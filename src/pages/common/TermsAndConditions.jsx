import React from "react";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

function TermsAndConditions() {
  return (
     <div className="container bg-color4 dark:bg-black/20 max-w-4xl py-10 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Terms & Conditions</h1>
        <Button variant="outline" onClick={() => history.back()}>
          Go Back
        </Button>
      </div>

      <Card className="p-6 dark:bg-black space-y-5">
        <section>
          <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
          <p className="text-muted-foreground">
            Welcome to AutoBlogger. By using this application, you agree to
            comply with and be bound by the following terms and conditions.
          </p>
        </section>

        <Separator />

        <section>
          <h2 className="text-xl font-semibold mb-2">2. User Responsibilities</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>You must provide accurate information during registration.</li>
            <li>You are responsible for maintaining the confidentiality of your account.</li>
            <li>You must not misuse the application or attempt unauthorized access.</li>
          </ul>
        </section>

        <Separator />

        <section>
          <h2 className="text-xl font-semibold mb-2">3. Content Ownership</h2>
          <p className="text-muted-foreground">
            All content you create or share through AutoBlogger remains yours.
            However, by posting it, you grant us permission to display and use
            the content within our platform.
          </p>
        </section>

        <Separator />

        <section>
          <h2 className="text-xl font-semibold mb-2">4. Restrictions</h2>
          <ul className="list-disc list-inside text-muted-foreground space-y-1">
            <li>No spamming or illegal content is allowed.</li>
            <li>Do not upload viruses or malicious scripts.</li>
            <li>Respect intellectual property rights of others.</li>
          </ul>
        </section>

        <Separator />

        <section>
          <h2 className="text-xl font-semibold mb-2">5. Termination</h2>
          <p className="text-muted-foreground">
            We reserve the right to terminate or suspend your access to the
            application at any time without notice for any violation of these
            terms.
          </p>
        </section>

        <Separator />

        <section>
          <h2 className="text-xl font-semibold mb-2">6. Modifications</h2>
          <p className="text-muted-foreground">
            We may revise these Terms & Conditions from time to time. Continued
            use of the app after changes indicates your acceptance of the new
            terms.
          </p>
        </section>

        <Separator />

        <section>
          <h2 className="text-xl font-semibold mb-2">7. Contact Us</h2>
          <p className="text-muted-foreground">
            If you have any questions about these Terms & Conditions, please contact our support team.
          </p>
        </section>
      </Card>
    </div>
  );
} 


export default TermsAndConditions