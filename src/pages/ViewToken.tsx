import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { tokenService } from '../services';
import { Copy, Check } from 'lucide-react';

export default function ViewToken() {
  const { t } = useLanguage();
  const [token, setToken] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const storedToken = tokenService.getToken();
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy token:', error);
    }
  };

  const getTokenParts = () => {
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    try {
      const decoded = tokenService.decodeToken(token);
      if (!decoded) return null;

      return {
        header: JSON.parse(atob(parts[0])),
        payload: decoded,
        signature: parts[2],
      };
    } catch (error) {
      console.error('Failed to parse token parts:', error);
      return null;
    }
  };

  const tokenParts = getTokenParts();

  if (!token) {
    return (
      <div className="text-center py-8">
        <h2 className="mb-4 text-2xl font-bold blue-text">{t('token.noToken')}</h2>
        <p className="text-main">{t('token.loginFirst')}</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 blue-text text-center">{t('token.title')}</h2>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Token Codificado */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-semibold">{t('token.encoded')}</h2>
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label={t('token.copyToken')}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-green-500">{t('token.copied')}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>{t('token.copyToken')}</span>
                </>
              )}
            </button>
          </div>
          <div className="overflow-x-auto">
            <pre className="rounded-md bg-gray-100 p-4 text-xs dark:bg-gray-800">
              <code className="break-all">{token}</code>
            </pre>
          </div>
        </div>

        {/* Token Decodificado */}
        <div>
          <h2 className="mb-4 text-xl font-semibold">{t('token.decoded')}</h2>
          
          {tokenParts && (
            <div className="space-y-4">
              {/* Header */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {t('token.header')}
                </h3>
                <pre className="overflow-x-auto rounded-md bg-blue-50 p-3 text-xs dark:bg-blue-900/20">
                  <code>{JSON.stringify(tokenParts.header, null, 2)}</code>
                </pre>
              </div>

              {/* Payload */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
                  {t('token.payload')}
                </h3>
                <pre className="overflow-x-auto rounded-md bg-purple-50 p-3 text-xs dark:bg-purple-900/20">
                  <code>{JSON.stringify(tokenParts.payload, null, 2)}</code>
                </pre>
              </div>

              {/* Signature */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-green-600 dark:text-green-400">
                  {t('token.signature')}
                </h3>
                <pre className="overflow-x-auto rounded-md bg-green-50 p-3 text-xs dark:bg-green-900/20">
                  <code className="break-all">{tokenParts.signature}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
