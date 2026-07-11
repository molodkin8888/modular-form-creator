import { createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import { appRouteElements } from './routes/AppRoutes'

export const appRouter = createBrowserRouter(createRoutesFromElements(appRouteElements))
