/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  clearMocks: true,
  moduleNameMapper: {
    '\\.svg(\\?.*)?$': '<rootDir>/test/svgMock.js',
    '\\.(gif|ttf|eot|png|jpg|jpeg|webp)(\\?.*)?$': '<rootDir>/test/fileMock.js',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '^~/(.*)$': '<rootDir>/src/$1'
  },
  transform: {
    '^.+\\.[jt]sx?$': [
      '@swc/jest',
      {
        module: {
          type: 'commonjs'
        },
        jsc: {
          target: 'es2022',
          parser: { syntax: 'ecmascript', jsx: true },
          transform: {
            react: { runtime: 'automatic' },
            optimizer: {
              globals: {
                vars: {
                  'import.meta.env': 'process.env'
                }
              }
            }
          }
        }
      }
    ]
  },
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/e2e/']
}
