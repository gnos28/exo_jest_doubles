import { registerUser } from "./registerUser";
import { Logger, UserRepository, EmailService } from "@domain/ports";

describe("registerUser", () => {
  test("Dummy (L'Objet Fantôme) 👻 - should register a user even if logger is just a dummy", async () => {
    // Dummy: Objets passés pour remplir les paramètres, jamais utilisés.
    const dummyLogger: Logger = {
      info: () => {},
    };

    const stubRepo: UserRepository = {
      save: async () => {},
      exists: async () => false,
    };

    const stubEmail: EmailService = {
      sendWelcomeEmail: async () => {},
    };

    const registerProvider = registerUser({
      logger: dummyLogger,
      userRepository: stubRepo,
      emailService: stubEmail,
    });

    const user = await registerProvider({
      email: "test@example.com",
      name: "Test User",
    });

    expect(user.email).toBe("test@example.com");
  });

  test("Stub (Le Bouchon) 🪵 - should throw an error if user already exists", async () => {
    // Stub: Renvoie une réponse fixe quelle que soit l'entrée.
    const stubRepo: UserRepository = {
      save: async () => {},
      exists: async () => true, // Toujours vrai pour simuler un conflit
    };

    const dummyLogger: Logger = { info: () => {} };
    const dummyEmail: EmailService = { sendWelcomeEmail: async () => {} };

    const registerProvider = registerUser({
      logger: dummyLogger,
      userRepository: stubRepo,
      emailService: dummyEmail,
    });

    await expect(
      registerProvider({ email: "already@exists.com", name: "Old User" })
    ).rejects.toThrow("User already exists");
  });

  test("Spy (L'Espion) 🕵️‍♂️ - should log a message when registering a user", async () => {
    // Spy: Enregistre les interactions.
    const spyLogger: Logger = {
      info: jest.fn(),
    };

    const stubRepo: UserRepository = {
      save: async () => {},
      exists: async () => false,
    };

    const stubEmail: EmailService = {
      sendWelcomeEmail: async () => {},
    };

    const registerProvider = registerUser({
      logger: spyLogger,
      userRepository: stubRepo,
      emailService: stubEmail,
    });

    await registerProvider({ email: "spy@example.com", name: "Spy User" });

    expect(spyLogger.info).toHaveBeenCalledWith(
      expect.stringContaining("spy@example.com")
    );
  });

  test("Mock (Le Scénariste) 🎭 - should call EmailService with the correct email", async () => {
    // Mock: Spy programmable avec des attentes strictes.
    const mockEmail: EmailService = {
      sendWelcomeEmail: jest.fn().mockResolvedValue(undefined),
    };

    const stubRepo: UserRepository = {
      save: async () => {},
      exists: async () => false,
    };

    const dummyLogger: Logger = { info: () => {} };

    const registerProvider = registerUser({
      logger: dummyLogger,
      userRepository: stubRepo,
      emailService: mockEmail,
    });

    await registerProvider({ email: "mock@example.com", name: "Mock User" });

    expect(mockEmail.sendWelcomeEmail).toHaveBeenCalledWith("mock@example.com");
  });

  test("Fake (Le Simulateur) 🏗️ - should persist user in an in-memory database", async () => {
    // Fake: Implémentation fonctionnelle mais simplifiée.
    const users = new Map<string, any>();

    const fakeRepo: UserRepository = {
      save: async (user) => {
        users.set(user.email, user);
      },
      exists: async (email) => users.has(email),
    };

    const dummyLogger: Logger = { info: () => {} };
    const dummyEmail: EmailService = { sendWelcomeEmail: async () => {} };

    const registerProvider = registerUser({
      logger: dummyLogger,
      userRepository: fakeRepo,
      emailService: dummyEmail,
    });

    await registerProvider({ email: "fake@example.com", name: "Fake User" });

    expect(users.size).toBe(1);
    expect(users.get("fake@example.com")?.name).toBe("Fake User");
  });
});
