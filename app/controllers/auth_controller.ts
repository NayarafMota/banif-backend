import AuthService from '#services/auth_service'
import { loginValidator } from '#validators/login_validator'

export default class AuthController {
  async login({ request, response, auth }) {
    try {
      const data = await request.validateUsing(loginValidator)

      const service = new AuthService()
      const user = await service.login(data.email, data.password)

      const token = await auth.use('api').createToken(user)

      return {
        user,
        token: token.value!.release()
      }
    } catch (error) {
      return response.badRequest({
        message: 'E-mail ou senha inválidos'
      })
    }
  }
}