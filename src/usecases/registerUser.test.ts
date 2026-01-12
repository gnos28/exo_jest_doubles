import { registerUser } from "./registerUser";
import { Logger, UserRepository, EmailService } from "@domain/ports";

describe("registerUser", () => {
  test("Dummy (L'Objet Fantôme) 👻 - should register a user even if logger is just a dummy", async () => {
    // TODO: Create a Dummy for Logger
    // const dummyLogger = ...

    // TODO: Create a Stub for UserRepository (exists: false)
    // const stubRepo = ...

    // TODO: Create a Stub for EmailService
    // const stubEmail = ...

    // const registerProvider = registerUser({ logger: dummyLogger, userRepository: stubRepo, emailService: stubEmail });
    // const user = await registerProvider({ email: "test@example.com", name: "Test User" });

    // expect(user.email).toBe("test@example.com");
  });

  test("Stub (Le Bouchon) 🪵 - should throw an error if user already exists", async () => {
    // TODO: Create a Stub for UserRepository that always returns true for exists
    // const stubRepo = ...

    // TODO: Create a Dummy for Logger and EmailService
    // const dummyLogger = ...
    // const dummyEmail = ...

    // const registerProvider = registerUser({ logger: dummyLogger, userRepository: stubRepo, emailService: dummyEmail });
    
    // await expect(registerProvider({ email: "already@exists.com", name: "Old User" }))
    //   .rejects.toThrow("User already exists");
  });

  test("Spy (L'Espion) 🕵️‍♂️ - should log a message when registering a user", async () => {
    // TODO: Create a Spy for Logger to check if 'info' was called
    // const spyLogger = ...

    // TODO: Create Stubs for other dependencies
    // const stubRepo = ...
    // const stubEmail = ...

    // const registerProvider = registerUser({ logger: spyLogger, userRepository: stubRepo, emailService: stubEmail });
    // await registerProvider({ email: "spy@example.com", name: "Spy User" });

    // TODO: Expect spyLogger.info to have been called
    // expect(spyLogger.info).toHaveBeenCalledWith(expect.stringContaining("spy@example.com"));
  });

  test("Mock (Le Scénariste) 🎭 - should call EmailService with the correct email", async () => {
    // TODO: Create a Mock for EmailService
    // const mockEmail = ...

    // TODO: Create Stubs for other dependencies
    // const stubRepo = ...
    // const dummyLogger = ...

    // const registerProvider = registerUser({ logger: dummyLogger, userRepository: stubRepo, emailService: mockEmail });
    // await registerProvider({ email: "mock@example.com", name: "Mock User" });

    // TODO: Expect mockEmail.sendWelcomeEmail to have been called with "mock@example.com"
    // expect(mockEmail.sendWelcomeEmail).toHaveBeenCalledWith("mock@example.com");
  });

  test("Fake (Le Simulateur) 🏗️ - should persist user in an in-memory database", async () => {
    // TODO: Create a Fake for UserRepository using a simple Map or Array
    // let users = [];
    // const fakeRepo = { ... }

    // TODO: Create Dummies for other dependencies
    // const dummyLogger = ...
    // const dummyEmail = ...

    // const registerProvider = registerUser({ logger: dummyLogger, userRepository: fakeRepo, emailService: dummyEmail });
    // await registerProvider({ email: "fake@example.com", name: "Fake User" });

    // TODO: Check if users array contains the new user
    // expect(users.length).toBe(1);
    // expect(users[0].email).toBe("fake@example.com");
  });
});
