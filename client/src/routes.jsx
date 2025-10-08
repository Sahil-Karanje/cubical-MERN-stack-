import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Auth from "./features/Auth/Auth";
import Contact from "./features/Contact/Contact";
import Profile from "./features/Profile/Profile";
import About from "./features/About/About";
import Products from "./features/Products/Products";
import Admin from "./features/Admin/Admin";

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />
    },
    {
        path: '/auth',
        element: <Auth />
    },
    {
        path: '/contact',
        element: <Contact />
    },
    {
        path: '/profile',
        element: <Profile />
    },
    {
        path: '/about',
        element: <About />
    },
    {
        path: '/products',
        element: <Products />
    },
    {
        path: '/admin',
        element: <Admin />
    }
])

export default router;