"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store";
import { login, register } from "@/store/authSlice";

export default function AuthPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
  });
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, message, user } = useSelector(
    (state: RootState) => state.auth
  );
  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  console.log("user", user);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      await dispatch(login({ email: form.email, password: form.password }));
    } else {
      await dispatch(
        register({
          email: form.email,
          password: form.password,
          name: form.name,
        })
      );
    }
    setForm({ email: "", password: "", name: "" });
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "40px auto",
        padding: 24,
        border: "1px solid #eee",
        borderRadius: 8,
      }}
    >
      <h2 style={{ textAlign: "center" }}>
        {isLogin ? "Đăng nhập" : "Đăng ký"}
      </h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div style={{ marginBottom: 12 }}>
            <input
              type="text"
              name="name"
              placeholder="Tên người dùng"
              value={form.name}
              onChange={handleChange}
              style={{ width: "100%", padding: 8 }}
              required
            />
          </div>
        )}
        <div style={{ marginBottom: 12 }}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={{ width: "100%", padding: 8 }}
            required
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            type="password"
            name="password"
            placeholder="Mật khẩu"
            value={form.password}
            onChange={handleChange}
            style={{ width: "100%", padding: 8 }}
            required
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            background: "#222",
            color: "#fff",
            border: 0,
            borderRadius: 4,
          }}
        >
          {isLogin ? "Đăng nhập" : "Đăng ký"}
        </button>
      </form>
      <div style={{ margin: "16px 0", textAlign: "center" }}>
        <button
          onClick={() => setIsLogin(!isLogin)}
          style={{
            background: "none",
            border: 0,
            color: "#0070f3",
            cursor: "pointer",
          }}
        >
          {isLogin
            ? "Chưa có tài khoản? Đăng ký"
            : "Đã có tài khoản? Đăng nhập"}
        </button>
      </div>
      {message && (
        <div style={{ color: "green", marginTop: 12 }}>{message}</div>
      )}
      {error && <div style={{ color: "red", marginTop: 12 }}>{error}</div>}
      {loading && (
        <div style={{ color: "#555", marginTop: 12 }}>Đang xử lý...</div>
      )}
    </div>
  );
}
