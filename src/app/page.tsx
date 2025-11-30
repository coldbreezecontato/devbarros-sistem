"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import { authClient } from "../../lib/auth-client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const formSchema = z.object({
  email: z.string().email("E-mail inválido!"),
  password: z.string().min(8, "A senha deve ter no mínimo 8 caracteres"),
});

type FormValues = z.infer<typeof formSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      setLoading(true);

      const { error } = await authClient.signIn.email({
        email: values.email,
        password: values.password,
        callbackURL: "/dashboard",
      });

      if (error) {
        toast.error(error?.message ?? "Erro ao entrar");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      toast.error("Erro ao entrar");
      setLoading(false);
    }
  }

  async function loginWithGoogle() {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
    });
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-[#08080c]">

      {/* LEFT SIDE */}
      <div className="relative hidden md:flex items-center justify-center">

        {/* Background abstract image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://i.pinimg.com/736x/11/00/a4/1100a423bfb6d3a36b3a1a3e71957610.jpg')",
          }}
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 from-black via-black/90 to-transparent" />

        {/* CONTENT */}
        <div className="relative z-10 px-12 max-w-xl">
          <h1 className="text-4xl font-bold text-white leading-tight drop-shadow-sm">
            Acesso exclusivo às ferramentas DevBarros
          </h1>

          <p className="text-zinc-300 text-lg mt-4 leading-relaxed">
            Baixe vídeos, faça sorteios, converta arquivos e use dezenas de utilitários premium criados para melhorar sua rotina digital.
          </p>

          {/* BADGES */}
          <div className="flex flex-wrap gap-3 mt-8">
            <span className="px-3 py-1 text-xs rounded-full bg-blue-600/25 text-blue-300 border border-blue-600/40">
              Baixar vídeos Pinterest
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-purple-600/25 text-purple-300 border border-purple-600/40">
              Sorteios
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-cyan-600/25 text-cyan-300 border border-cyan-600/40">
              Conversores
            </span>
            <span className="px-3 py-1 text-xs rounded-full bg-emerald-600/25 text-emerald-300 border border-emerald-600/40">
              Utilidades Premium
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="flex items-center justify-center px-6 bg-[#0b0b10]">
        <Card className="w-full max-w-md bg-zinc-900/80 backdrop-blur-xl border border-white/10 shadow-xl rounded-2xl">

          <CardHeader>
            <CardTitle className="text-white text-center text-3xl font-bold from-white to-blue-400 bg-clip-text">
              Entrar na Plataforma
            </CardTitle>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                {/* EMAIL */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-300">E-mail</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="seu@email.com"
                          className="bg-zinc-800/60 border-zinc-700 text-white rounded-xl focus-visible:ring-blue-500 h-12"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* SENHA */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-300">Senha</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="********"
                          className="bg-zinc-800/60 border-zinc-700 text-white rounded-xl focus-visible:ring-blue-500 h-12"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* BUTTON */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 rounded-xl h-12 text-lg font-semibold shadow-lg shadow-blue-600/20 transition-all"
                >
                  {loading ? "Entrando..." : "Entrar"}
                </Button>
              </form>
            </Form>
          </CardContent>

          <CardFooter className="flex flex-col gap-4">
            <Button
              onClick={loginWithGoogle}
              className="w-full bg-white text-black hover:bg-zinc-200 rounded-xl h-12 font-semibold"
            >
              Entrar com Google
            </Button>

            <p className="text-center text-sm text-zinc-400 hover:text-zinc-200 cursor-pointer transition">
              Esqueceu sua senha?
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
