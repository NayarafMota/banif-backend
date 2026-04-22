import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'

router.get('/', () => {
  return 'API BANIF funcionando'
})

router.post('/login', [AuthController, 'login'])