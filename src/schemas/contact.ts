import { z } from 'astro/zod'

export const contactSchema = z.object({
  property: z.string().optional(),
  name: z.string().trim().min(2, 'Indiquez votre nom (2 caractères minimum).').max(80, 'Nom trop long.'),
  email: z.email('Indiquez une adresse email valide.'),
  subject: z.string().trim().min(3, 'Indiquez un sujet.').max(100, 'Sujet trop long.'),
  message: z.string().trim().min(10, 'Votre message est trop court (10 caractères minimum).').max(2000, 'Message trop long.')
});