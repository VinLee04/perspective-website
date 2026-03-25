import ReactLenis from 'lenis/react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.tsx'
import './index.css'
import { AboutPage, ContactPage, HomePage, PortfolioPage, ServicesPage, TestimonialsPage } from "./pages/Home.tsx"

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: '/home',
        element: <HomePage />
      },
      {
        path: '/services',
        element: <ServicesPage />
      },
      {
        path: '/portfolio',
        element: <PortfolioPage />
      },
      {
        path: '/testimonials',
        element: <TestimonialsPage />
      },
      {
        path: '/about',
        element: <AboutPage />
      },
      {
        path: '/contact',
        element: <ContactPage />
      },
    ]
  }
]);

createRoot(document.getElementById('root')!).render(
  <ReactLenis root>
    <RouterProvider router={router} />
  </ReactLenis>
)
