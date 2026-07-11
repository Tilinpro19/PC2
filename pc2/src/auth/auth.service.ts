import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { LoginBody, RegisterBody, User, SafeUser } from "./auth.types";

const users: User[] = [];

function toSafeUser(user: User): SafeUser {
  return {
    id: user.id,
    name: user.name,
    lastname: user.lastname,
    email: user.email,
  };
}

export class AuthService {
  async register(data: RegisterBody) {
    const { name, lastname, email, password } = data;

    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) throw new Error("El correo ya está registrado");

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      lastname,
      email,
      passwordHash,
    };

    users.push(newUser);

    const token = jwt.sign(
      { sub: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || "dev_secret",
      { expiresIn: "1d" }
    );

    return {
      message: "Usuario registrado correctamente",
      token,
      user: toSafeUser(newUser),
    };
  }

  async login(data: LoginBody) {
    const { email, password } = data;

    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) throw new Error("Credenciales inválidas");

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new Error("Credenciales inválidas");

    const token = jwt.sign(
      { sub: user.id, email: user.email },
      process.env.JWT_SECRET || "dev_secret",
      { expiresIn: "1d" }
    );

    return {
      message: "Login exitoso",
      token,
      user: toSafeUser(user),
    };
  }
}
