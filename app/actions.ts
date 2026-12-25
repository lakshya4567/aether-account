"use server";

import { signIn, signOut } from "@logto/next/server-actions";
import { redirect } from "next/navigation";
import { logtoConfig } from "./logto";

export async function startSignIn() {
  await signIn(logtoConfig);
}

export async function startSignOut() {
  await signOut(logtoConfig);
  redirect("/");
}