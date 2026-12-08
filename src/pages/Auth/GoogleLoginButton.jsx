import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import { GoogleLogin } from '@react-oauth/google'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { loginWithGoogleAPI } from '~/redux/user/userSlice'

function GoogleLoginButton() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  const handleGoogleSuccess = (credentialResponse) => {
    if (!credentialResponse?.credential) {
      toast.error('Failed to retrieve Google credentials.')
      return
    }

    toast.promise(
      dispatch(loginWithGoogleAPI({ credential: credentialResponse.credential })),
      {
        pending: 'Signing in with Google...'
      }
    ).then((res) => {
      if (!res.error) {
        navigate('/')
      }
    })
  }

  return (
    <Box sx={{ padding: '0 1em 1em 1em' }}>
      <Divider sx={{ mb: 1.5, fontSize: '0.85rem', color: 'text.secondary' }}>OR</Divider>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        {googleClientId ? (
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => toast.error('Google Sign-In failed. Please try again.')}
            useOneTap={false}
            width="340"
          />
        ) : (
          <Button
            variant="outlined"
            fullWidth
            disabled
            sx={{ textTransform: 'none' }}
          >
            Continue with Google (Missing VITE_GOOGLE_CLIENT_ID)
          </Button>
        )}
      </Box>
    </Box>
  )
}

export default GoogleLoginButton
