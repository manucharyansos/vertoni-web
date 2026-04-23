export const useLocaleState = () => {
    return useState<'hy' | 'ru' | 'en'>('locale', () => 'hy')
}
