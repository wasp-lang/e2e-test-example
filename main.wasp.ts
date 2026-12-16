import { action, app, page, query, route } from "@wasp/spec";

import { LoginPage } from "./src/auth/LoginPage" with { type: "ref" };
import { SignupPage } from "./src/auth/SignupPage" with { type: "ref" };
import { MainPage } from "./src/MainPage" with { type: "ref" };
import {
  createTask,
  deleteTasks,
  updateTask,
} from "./src/tasks/actions" with { type: "ref" };
import { getTasks } from "./src/tasks/queries" with { type: "ref" };

export default app({
  name: "e2eTestExample",
  wasp: { version: "^0.27.0" },
  title: "e2e-test-example",
  head: ["<link rel='icon' href='/favicon.ico' />"],
  auth: {
    userEntity: "User",
    methods: {
      usernameAndPassword: {},
    },
    onAuthFailedRedirectTo: "/login",
  },
  spec: [
    route("RootRoute", "/", page(MainPage, { authRequired: true })),
    route("LoginRoute", "/login", page(LoginPage)),
    route("SignupRoute", "/signup", page(SignupPage)),

    query(getTasks, { entities: ["Task"] }),
    action(createTask, { entities: ["Task"] }),
    action(updateTask, { entities: ["Task"] }),
    action(deleteTasks, { entities: ["Task"] }),
  ],
});
