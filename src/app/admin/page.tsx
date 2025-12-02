'use client';
import { useForm, useFieldArray, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useDoc, useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { doc, collection, getDocs, writeBatch } from 'firebase/firestore';
import {
  setDocumentNonBlocking,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from '@/firebase/non-blocking-updates';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import React, { useEffect } from 'react';


const profileSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  title: z.string().min(1, 'Title is required'),
  tagline: z.string().min(1, 'Tagline is required'),
  profilePicture: z.string().url('Must be a valid URL'),
  bio: z.string().min(1, 'Bio is required'),
  email: z.string().email(),
  location: z.string(),
});

const educationSchema = z.object({
  id: z.string().optional(),
  institution: z.string().min(1, 'Institution is required'),
  degree: z.string().min(1, 'Degree is required'),
  major: z.string().min(1, 'Major is required'),
  graduationYear: z.coerce.number(),
  description: z.string().optional(),
});

const skillSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Skill name is required'),
  level: z.coerce.number().min(0).max(100),
});

const serviceSchema = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  icon: z.string().optional(),
  certificateUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

const projectSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Project title is required'),
  description: z.string().min(1, 'Description is required'),
  image: z.string().url('Must be a valid URL'),
  liveDemoUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
});

const formSchema = z.object({
  profile: profileSchema,
  education: z.array(educationSchema),
  skills: z.array(skillSchema),
  services: z.array(serviceSchema),
  projects: z.array(projectSchema),
});

type FormData = z.infer<typeof formSchema>;

type CollectionName = 'education' | 'skills' | 'services' | 'projects';

// Function to recursively convert undefined values to null
function convertUndefinedToNull(obj: any) {
  if (obj === null || obj === undefined) {
    return null;
  }
  if (Array.isArray(obj)) {
    return obj.map(item => convertUndefinedToNull(item));
  }
  if (typeof obj === 'object') {
    const newObj: { [key: string]: any } = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        const value = obj[key];
        newObj[key] = (value === undefined) ? null : convertUndefinedToNull(value);
      }
    }
    return newObj;
  }
  return obj;
}


export default function AdminDashboard() {
  const firestore = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const userId = 'tejaswini_choudhury'; // Hardcoded for this specific portfolio

  const userProfileRef = useMemoFirebase(
    () => (firestore ? doc(firestore, `users/${userId}`) : null),
    [firestore, userId]
  );
  const educationColRef = useMemoFirebase(
    () => (firestore ? collection(firestore, `users/${userId}/education`) : null),
    [firestore, userId]
  );
  const skillsColRef = useMemoFirebase(
    () => (firestore ? collection(firestore, `users/${userId}/skills`) : null),
    [firestore, userId]
  );
  const servicesColRef = useMemoFirebase(
    () => (firestore ? collection(firestore, `users/${userId}/services`) : null),
    [firestore, userId]
  );
  const projectsColRef = useMemoFirebase(
    () => (firestore ? collection(firestore, `users/${userId}/projects`) : null),
    [firestore, userId]
  );

  const { data: profileData, isLoading: isProfileLoading } = useDoc(userProfileRef);
  const { data: educationData, isLoading: isEducationLoading } = useCollection(educationColRef);
  const { data: skillsData, isLoading: isSkillsLoading } = useCollection(skillsColRef);
  const { data: servicesData, isLoading: isServicesLoading } = useCollection(servicesColRef);
  const { data: projectsData, isLoading: isProjectsLoading } = useCollection(projectsColRef);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    values: {
      profile: profileData || { name: '', title: '', tagline: '', profilePicture: '', bio: '', email: '', location: '' },
      education: educationData || [],
      skills: skillsData || [],
      services: servicesData || [],
      projects: projectsData || [],
    },
    resetOptions: {
      keepDirtyValues: true,
    },
  });

  const { fields: educationFields, append: appendEducation, remove: removeEducation } = useFieldArray({ control: form.control, name: "education" });
  const { fields: skillsFields, append: appendSkill, remove: removeSkill } = useFieldArray({ control: form.control, name: "skills" });
  const { fields: servicesFields, append: appendService, remove: removeService } = useFieldArray({ control: form.control, name: "services" });
  const { fields: projectsFields, append: appendProject, remove: removeProject } = useFieldArray({ control: form.control, name: "projects" });

  useEffect(() => {
    // TEMPORARY: This will clear the services collection.
    const clearServices = async () => {
      if (firestore) {
        const servicesCollection = collection(firestore, `users/${userId}/services`);
        const servicesSnapshot = await getDocs(servicesCollection);
        if (!servicesSnapshot.empty) {
          const batch = writeBatch(firestore);
          servicesSnapshot.docs.forEach((doc) => {
            batch.delete(doc.ref);
          });
          await batch.commit();
          toast({
            title: "Certificates Cleared",
            description: "All certificate entries have been removed. This message will be removed next.",
          });
          // We can't force a reload of the useCollection hook data easily, 
          // but this sets the form state correctly for the current session.
          form.setValue('services', []);
        }
      }
    };

    // Run once.
    clearServices();

  }, [firestore, userId, toast, form]);

  useEffect(() => {
    // TEMPORARY: This will clear the projects collection.
    const clearProjects = async () => {
      if (firestore) {
        const projectsCollection = collection(firestore, `users/${userId}/projects`);
        const projectsSnapshot = await getDocs(projectsCollection);
        if (!projectsSnapshot.empty) {
          const batch = writeBatch(firestore);
          projectsSnapshot.docs.forEach((doc) => {
            batch.delete(doc.ref);
          });
          await batch.commit();
          toast({
            title: "Projects Cleared",
            description: "All project entries have been removed. This message will be removed next.",
          });
          // Set the form state correctly for the current session.
          form.setValue('projects', []);
        }
      }
    };

    // Run once.
    clearProjects();

  }, [firestore, userId, toast, form]);


  const onSubmit: SubmitHandler<FormData> = (data) => {
    if (!firestore || !user) return;
    
    const cleanedData = convertUndefinedToNull(data);

    // Update profile
    setDocumentNonBlocking(doc(firestore, `users/${userId}`), { ...cleanedData.profile, id: userId }, { merge: true });

    // Update subcollections
    cleanedData.education.forEach(item => {
      const ref = item.id ? doc(firestore, `users/${userId}/education`, item.id) : doc(collection(firestore, `users/${userId}/education`));
      setDocumentNonBlocking(ref, { ...item, userProfileId: userId, id: ref.id }, { merge: true });
    });
    cleanedData.skills.forEach(item => {
      const ref = item.id ? doc(firestore, `users/${userId}/skills`, item.id) : doc(collection(firestore, `users/${userId}/skills`));
      setDocumentNonBlocking(ref, { ...item, userProfileId: userId, id: ref.id }, { merge: true });
    });
    cleanedData.services.forEach(item => {
      const ref = item.id ? doc(firestore, `users/${userId}/services`, item.id) : doc(collection(firestore, `users/${userId}/services`));
      setDocumentNonBlocking(ref, { ...item, userProfileId: userId, id: ref.id }, { merge: true });
    });
    cleanedData.projects.forEach(item => {
      const ref = item.id ? doc(firestore, `users/${userId}/projects`, item.id) : doc(collection(firestore, `users/${userId}/projects`));
      setDocumentNonBlocking(ref, { ...item, userProfileId: userId, id: ref.id }, { merge: true });
    });

    toast({
      title: 'Success!',
      description: 'Your portfolio has been updated.',
    });
  };
  
 const handleRemove = (collectionName: CollectionName, removeFn: (index: number) => void, fields: ({id?: string})[], index: number) => {
    const item = fields[index];
    const itemId = item.id;

    if (itemId && firestore) {
      const docRef = doc(firestore, `users/${userId}/${collectionName}`, itemId);
      deleteDocumentNonBlocking(docRef);
      removeFn(index); // Optimistically remove from UI
      toast({
          title: "Item removed",
          description: "The item has been permanently removed from your portfolio."
      });
    } else {
       // If it has no ID, it's a new, unsaved item. Just remove from UI.
       removeFn(index);
       toast({
        title: "Item removed",
        description: "The unsaved item has been removed."
      });
    }
  };


  if (isProfileLoading || isEducationLoading || isSkillsLoading || isServicesLoading || isProjectsLoading) {
    return <div>Loading...</div>;
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <h1 className="text-2xl font-bold">Edit Portfolio</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          
          <Card>
            <CardHeader><CardTitle>User Profile</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <FormField control={form.control} name="profile.name" render={({ field }) => (<FormItem><FormLabel>Name</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="profile.title" render={({ field }) => (<FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="profile.tagline" render={({ field }) => (<FormItem><FormLabel>Tagline</FormLabel><FormControl><Textarea {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="profile.profilePicture" render={({ field }) => (<FormItem><FormLabel>Profile Picture URL</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="profile.bio" render={({ field }) => (<FormItem><FormLabel>Bio</FormLabel><FormControl><Textarea {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="profile.email" render={({ field }) => (<FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
              <FormField control={form.control} name="profile.location" render={({ field }) => (<FormItem><FormLabel>Location</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Education</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {educationFields.map((field, index) => (
                <div key={field.id} className="space-y-2 p-4 border rounded-md relative">
                  <FormField control={form.control} name={`education.${index}.institution`} render={({ field }) => (<FormItem><FormLabel>Institution</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (<FormItem><FormLabel>Degree</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`education.${index}.major`} render={({ field }) => (<FormItem><FormLabel>Major</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`education.${index}.graduationYear`} render={({ field }) => (<FormItem><FormLabel>Graduation Year</FormLabel><FormControl><Input type="number" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`education.${index}.description`} render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2"><Trash /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleRemove('education', removeEducation, educationFields, index)}>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))}
              <Button type="button" onClick={() => appendEducation({ institution: '', degree: '', major: '', graduationYear: new Date().getFullYear(), description: '' })}>Add Education</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {skillsFields.map((field, index) => (
                <div key={field.id} className="space-y-2 p-4 border rounded-md relative">
                  <FormField control={form.control} name={`skills.${index}.name`} render={({ field }) => (<FormItem><FormLabel>Skill Name</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`skills.${index}.level`} render={({ field }) => (<FormItem><FormLabel>Proficiency Level (0-100)</FormLabel><FormControl><Input type="number" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                   <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2"><Trash /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleRemove('skills', removeSkill, skillsFields, index)}>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))}
              <Button type="button" onClick={() => appendSkill({ name: '', level: 80 })}>Add Skill</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>My Certificates</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {servicesFields.map((field, index) => (
                <div key={field.id} className="space-y-2 p-4 border rounded-md relative">
                  <FormField control={form.control} name={`services.${index}.name`} render={({ field }) => (<FormItem><FormLabel>Certificate Name</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`services.${index}.description`} render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`services.${index}.certificateUrl`} render={({ field }) => (<FormItem><FormLabel>Certificate URL</FormLabel><FormControl><Input placeholder="https://example.com/certificate.pdf" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                   <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2"><Trash /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleRemove('services', removeService, servicesFields, index)}>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))}
              <Button type="button" onClick={() => appendService({ name: '', description: '', certificateUrl: '' })}>Add Certificate</Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader><CardTitle>Projects</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {projectsFields.map((field, index) => (
                <div key={field.id} className="space-y-2 p-4 border rounded-md relative">
                  <FormField control={form.control} name={`projects.${index}.title`} render={({ field }) => (<FormItem><FormLabel>Project Title</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`projects.${index}.description`} render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`projects.${index}.image`} render={({ field }) => (<FormItem><FormLabel>Image URL</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name={`projects.${index}.liveDemoUrl`} render={({ field }) => (<FormItem><FormLabel>Live Demo URL</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                   <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2"><Trash /></Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete this item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleRemove('projects', removeProject, projectsFields, index)}>Continue</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ))}
              <Button type="button" onClick={() => appendProject({ title: '', description: '', image: '', liveDemoUrl: '' })}>Add Project</Button>
            </CardContent>
          </Card>


          <Button type="submit">Save Changes</Button>
        </form>
      </Form>
    </main>
  );
}

