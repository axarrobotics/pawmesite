'use server';

import { z } from 'zod';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function subscribeToNewsletter(email: string): Promise<{ success: boolean; message?: string }> {
  const emailSchema = z.string().email();
  const validation = emailSchema.safeParse(email);

  if (!validation.success) {
    return { success: false, message: 'Invalid email address provided.' };
  }

  try {
    // Add the email to your Firestore database.
    await addDoc(collection(db, 'newsletter_subscriptions'), {
      email: validation.data,
      subscribedAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error('Newsletter subscription failed:', error);
    return { success: false, message: 'Could not subscribe. Please try again later.' };
  }
}
