export const useNewsletter = () => {
  const api = useApi()
  const { t, locale } = useI18n()

  const email = ref('')
  const loading = ref(false)
  const successMessage = ref('')
  const errorMessage = ref('')

  const submitNewsletter = async (source = 'website') => {
    successMessage.value = ''
    errorMessage.value = ''

    const normalizedEmail = email.value.trim().toLowerCase()

    if (!normalizedEmail) {
      errorMessage.value = t('newsletter.required')
      return
    }

    loading.value = true

    try {
      await api('/newsletter-subscriptions', {
        method: 'POST',
        body: {
          email: normalizedEmail,
          locale: locale.value,
          source,
        },
      })

      successMessage.value = t('newsletter.success')
      email.value = ''
    } catch (error: any) {
      errorMessage.value = error?.data?.message || t('newsletter.error')
    } finally {
      loading.value = false
    }
  }

  return {
    email,
    loading,
    successMessage,
    errorMessage,
    submitNewsletter,
  }
}
