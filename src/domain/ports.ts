import { User } from "./user";

export type Logger = {
  info: (message: string) => void;
};

export type UserRepository = {
  save: (user: User) => Promise<void>;
  exists: (email: string) => Promise<boolean>;
};

export type EmailService = {
  sendWelcomeEmail: (email: string) => Promise<void>;
};
