import { faker } from "@faker-js/faker";

export type Post = {
  title: string;
  body: string;
};

export default function createRandomPost() {
  return {
    title: `${faker.hacker.adjective()} ${faker.hacker.noun()}`,
    body: faker.hacker.phrase(),
  };
}
