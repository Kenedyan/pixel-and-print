"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { isAdminUnlocked } from "@/lib/adminAccess";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    let active = true;

    const verifyAccess = async () => {
      if (isAdminUnlocked()) {
        if (active) setAllowed(true);
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!active) return;

      if (session) {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/");
      }
    };

    verifyAccess();

    return () => {
      active = false;
    };
  }, [router]);

  if (!allowed) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <LoginForm />
    </div>
  );
}
