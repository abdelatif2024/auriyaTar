"use client";

import z from 'zod';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from 'sonner';

import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";

import { useMutation, useQueryClient } from '@tanstack/react-query';

import { registerShema } from "../../shemas";
import Link from 'next/link';
import { Poppins } from 'next/font/google';
import { cn } from '@/lib/utils';
import { useTRPC } from '@/trpc/client';
import { useRouter } from 'next/navigation';

const poppins = Poppins({
    subsets: ["latin"],
    weight: ["700"],
});

export const SignUpView = () => {

    const router = useRouter();
    const queryClient = useQueryClient();

    const trpc = useTRPC();
    const register = useMutation(trpc.auth.regsiter.mutationOptions({
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
            router.push("/");
        },
    }));

    const form = useForm<z.infer<typeof registerShema>>({
        mode: "all",
        resolver: zodResolver(registerShema),
        defaultValues: {
            email: "",
            password: "",
            username: "",
        },
    });

    const onSubmit = (values: z.infer<typeof registerShema>) => {
        register.mutate(values);
    }

    const username = form.watch("username");
    const userNameErrors = form.formState.errors.username;
    const showPreview = username && !userNameErrors;

    return (
        <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="bg-[#F4F4F0] h-screen w-full lg:col-span-3 overflow-y-auto">
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className='flex flex-col gap-8 p-4 lg:-16'
                    >
                        <div className='flex items-center justify-between m-8'>
                            <Link href="/">
                                <span className={cn("text-2xl font-semibold", poppins.className)}>
                                    Auriya
                                </span>
                            </Link>
                            <Button
                                asChild
                                variant="ghost"
                                size="sm"
                                className="text-base border-none underline"
                            >
                                <Link prefetch href="/sign-in">
                                    Sign in
                                </Link>
                            </Button>
                        </div>

                        <h1 className='text-4xl font-medium'>
                            Join over 1,200 creators earning money on Auriya.
                        </h1>

                        <FormField 
                            control={form.control}
                            name='username'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className='text-base'>Username</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormDescription
                                        className={cn("hidden", showPreview && "block")}
                                    >
                                        Your store will be available at&nbsp;
                                        {/* TODO: Use proper method to generate preview url */}
                                        <strong>{username}</strong>
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField 
                            control={form.control}
                            name='email'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className='text-base'>Email</FormLabel>
                                    <FormControl>
                                        <Input {...field} type='email'/>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField 
                            control={form.control}
                            name='password'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className='text-base'>Password</FormLabel>
                                    <FormControl>
                                        <Input {...field} type='password'/>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            disabled={register.isPending}    
                            type='submit'
                            size="lg"
                            variant="elevated"
                            className="bg-black text-white hover:bg-pink-400 hover:text-primary"
                        >
                            Create account
                        </Button>
                    </form>
                </Form>

            </div>
            <div 
                className="h-screen w-full lg:col-span-2 hidden lg:block"
                style={{ 
                    backgroundImage: "url('/auth-bg.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                 }}
            />
        </div>
    );
}