
import Dashboard from './dashboard'
import Login from './login'
import SignUp from './SignUp'

export const routes = [
  { path: '/', component: Login },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/signup', component: SignUp }
]