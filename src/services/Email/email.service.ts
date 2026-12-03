import emailSender from "../../helpers/emailSender";

export interface ISendEmailQueuePayload {
  to: string;
  subject: string;
  html: string;
}

/**
 * Sends email directly on serverless runtimes (e.g. Vercel) where no background
 * BullMQ worker runs, or enqueues into BullMQ on persistent server hosts.
 */
export const sendEmailViaQueue = async (payload: ISendEmailQueuePayload) => {
  if (process.env.VERCEL) {
    return emailSender(payload);
  }
  const { emailQueue } = await import("./email.queue");
  return emailQueue.add("sendEmailJob", payload);
};

export const EmailQueueService = {
  sendEmailViaQueue,
};
