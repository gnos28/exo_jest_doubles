module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleNameMapper: {
    '^@domain/(.*)$': '<rootDir>/src/domain/$1',
    '^@usecases/(.*)$': '<rootDir>/src/usecases/$1',
    '^@infra/(.*)$': '<rootDir>/src/infra/$1',
  },
};
