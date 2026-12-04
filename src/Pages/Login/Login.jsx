import { useState } from "react";
import ResultModal from "../../components/ResultModal.jsx";
import { login } from "../../../scripts/funcs/auth.js";
import Loader from "../../components/Loader.jsx";
import AIFloatingButton from
  "../../features/AI/components/AIFloatingButton.jsx";

import AIChat from
  "../../features/AI/components/AIChat.jsx";
const dashboardRoutes = {
  ADMIN: "/pages/Admin/Dashboard/dashboard.html",
  CUSTOMER: "/pages/Customer/dashboard.html",
  RECEPTIONIST: "/pages/Receptionist/dashboard.html",
  MECHANIC: "/pages/Mechanic/dashboard.html",
  OIL_TECHNICIAN: "/pages/Oil-Technician/dashboard.html",
  BODY_REPAIR: "/pages/Body-Repair/dashboard.html",
  DETAILING_TECHNICIAN: "/pages/Detailing-Technician/dashboard.html",
  WASH_TECHNICIAN: "/pages/Wash-Technician/dashboard.html",
};
function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    

    setLoading(true);
       
    setModal(null);

    try {
      const result = await login({
        identifier: identifier.trim(),
        password,
      });

      if (!result.success) {
        setModal({
          type: "error",
           icon: "/images/Gifs/error.gif",
          message: result.message,
        });

        return;
      }
      const dashboardRoute = dashboardRoutes[result.data.role];

      if (!dashboardRoute) {
        setModal({
          type: "error",
           icon: "/images/Gifs/error.gif",
          message: "Your account does not have a valid dashboard.",
        });

        return;
      }
      setModal({
        type: "success",
          icon: "/images/Gifs/success.gif",
        message: "You have logged in successfully.",
        redirect: dashboardRoute,
      });
      // Navigation will be handled here.
    } catch (error) {
      console.error(error);

      setModal({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }
  

  return (
    <main
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: 'url("/images/cover.png")' }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/25"></div>

      {/* CENTER */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        {/* LOGIN CARD */}
        <div className="login-card h-155 w-120 max-w-full rounded-2xl px-10 py-4 bg-white/45 shadow-2xl overflow-y-auto">
          {/* HEADER */}
          <div className="mb-9 text-center">
            <div className="mx-auto mb-5 flex h-16 items-center justify-center">
              <img src="/images/icon-2.png" alt="logo-png" />
            </div>

            <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>

            <p className="mt-2 text-sm text-zinc-950">
              Sign in to your AutoCare account
            </p>
          </div>

          {/* FORM */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* EMAIL */}
            <div>
              <label
                htmlFor="identifier"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Email address
              </label>

              <input
                id="identifier"
                name="identifier"
                type="text"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                placeholder="john@example.com"
                className="h-12 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-slate-700"
                >
                  Password
                </label>

                <a
                  href="#"
                  className="text-xs font-medium text-indigo-800 transition hover:text-blue-500"
                >
                  Forgot password?
                </a>
              </div>

              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                className="h-12 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            {/* REMEMBER */}
            <div className="flex items-center gap-2 pt-1">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
              />

              <label htmlFor="remember" className="text-sm text-slate-700">
                Remember me
              </label>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex h-12 w-full items-center justify-center rounded-lg bg-blue-500 text-sm font-semibold text-white transition hover:bg-indigo-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
     
          {/* DIVIDER */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200"></div>
            <span className="text-xs text-slate-400">OR</span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          {/* REGISTER */}
          <div className="text-center">
            <p className="text-sm text-zinc-950">
              Don't have an account?
              <a
                href="/register.html"
                className="ml-1 font-semibold text-indigo-800 transition hover:text-blue-500"
              >
                Create an account
              </a>
            </p>
          </div>
        </div>
      </div>
      {/* AI ASSISTANT */}

{isAIChatOpen && (
  <AIChat
    onClose={() => setIsAIChatOpen(false)}
  />
)}

<AIFloatingButton
  onClick={() => setIsAIChatOpen(prev => !prev)}
/>
 {loading && (
        <Loader
          message="Signing in..."
          submessage="Please wait while we verify your credentials."
        />
      )}

      {/* RESULT MODAL */}
      {modal && (
        <ResultModal
          type={modal.type}
          icon={modal.icon}
          message={modal.message}
          onClose={() => {
            if (modal.redirect) {
              window.location.href = modal.redirect;
            } else {
              setModal(null);
            }
          }}
        />
      )}
    </main>
  );
}

export default Login;
