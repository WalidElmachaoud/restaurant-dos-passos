import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || '',
    };
  }

  override componentDidCatch(error: Error): void {
    console.error('Application ErrorBoundary:', error);
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  override render() {
    if (this.state.hasError) {
      const docLang = document.documentElement.lang;
      const lang: Language =
        docLang === 'en' || docLang === 'es' || docLang === 'ar' || docLang === 'fr'
          ? docLang
          : 'fr';
      const copy = TRANSLATIONS[lang].errorBoundary;

      const isPerm =
        this.state.errorMessage.includes('permission') ||
        this.state.errorMessage.includes('PERMISSION_DENIED');

      return (
        <div className="min-h-[320px] flex items-center justify-center p-8 bg-[#F8FAFC]">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3 text-[#0C1B2A]">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
              <h2 className="font-display text-2xl font-semibold">{copy.title}</h2>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {isPerm ? copy.permissionDenied : copy.generic}
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0C4A6E] rounded-lg hover:bg-[#075985] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{copy.retry}</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
