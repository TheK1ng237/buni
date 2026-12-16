'use client';
import { useEffect, useCallback } from 'react';
import { useAvsEngineStore } from '../store/useAvsEngineStore';
import { get } from '@buni/api';
import type { HeritagePiece } from '../types';
import { getUserFacingErrorKey } from '@/core/errors/user-facing-error';
import { useTranslations } from '@/i18n';

export function useHeritage() {
  const errorT = useTranslations('errors');
  const { pieces, selected, isLoading, error, setPieces, setLoading, setError,
          selectPiece, clearSelection, filteredPieces } = useAvsEngineStore();

  const fetchPieces = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const data = await get<HeritagePiece[]>('/heritage');
      setPieces(data);
    } catch (err) {
      setError(errorT(getUserFacingErrorKey(err)));
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setPieces, errorT]);

  useEffect(() => { void fetchPieces(); }, [fetchPieces]);

  return { pieces, selected, isLoading, error, selectPiece, clearSelection,
           filteredPieces: filteredPieces(), refetch: fetchPieces };
}
