import { User } from "@domain/user";
import { Logger, UserRepository, EmailService } from "@domain/ports";

export type RegisterUserDependencies = {
  logger: Logger;
  userRepository: UserRepository;
  emailService: EmailService;
};

export type RegisterUserProps = {
  email: string;
  name: string;
};

export const registerUser =
  (deps: RegisterUserDependencies) =>
  async (props: RegisterUserProps): Promise<User> => {
    deps.logger.info(`Registering user with email: ${props.email}`);

    const userExists = await deps.userRepository.exists(props.email);
    if (userExists) {
      throw new Error("User already exists");
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      email: props.email,
      name: props.name,
    };

    await deps.userRepository.save(newUser);
    await deps.emailService.sendWelcomeEmail(newUser.email);

    return newUser;
  };
