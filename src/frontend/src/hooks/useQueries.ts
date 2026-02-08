import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Chapter, Question, Board, Class as ClassLevel, Subject } from '../backend';

export function useGetChapters(board: Board | null, classLevel: ClassLevel | null, subject: Subject | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Chapter[]>({
    queryKey: ['chapters', board, classLevel, subject],
    queryFn: async () => {
      if (!actor || !board || !classLevel || !subject) return [];
      return actor.getChapters(board, classLevel, subject);
    },
    enabled: !!actor && !actorFetching && !!board && !!classLevel && !!subject
  });
}

export function useGetQuestions(board: Board | null, classLevel: ClassLevel | null, subject: Subject | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Question[]>({
    queryKey: ['questions', board, classLevel, subject],
    queryFn: async () => {
      if (!actor || !board || !classLevel || !subject) return [];
      return actor.getQuestions(board, classLevel, subject);
    },
    enabled: !!actor && !actorFetching && !!board && !!classLevel && !!subject
  });
}

export function useCreateChapter() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (chapter: Chapter) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createChapter(chapter);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chapters'] });
    }
  });
}

export function useUpdateChapter() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (chapter: Chapter) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateChapter(chapter);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chapters'] });
    }
  });
}

export function useDeleteChapter() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { board: Board; classLevel: ClassLevel; subject: Subject; chapterNumber: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteChapter(params.board, params.classLevel, params.subject, params.chapterNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chapters'] });
    }
  });
}

export function useCreateQuestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (question: Question) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createQuestion(question);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
    }
  });
}

export function useUpdateQuestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (question: Question) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateQuestion(question);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
    }
  });
}

export function useDeleteQuestion() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (questionId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteQuestion(questionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
    }
  });
}

export function useGeneratePaper() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (params: {
      board: Board;
      classLevel: ClassLevel;
      subject: Subject;
      paperType: string;
      config: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.generatePaper(params.board, params.classLevel, params.subject, params.paperType, params.config);
    }
  });
}

export function useGetSavedPapers() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['savedPapers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSavedPapers();
    },
    enabled: !!actor && !actorFetching
  });
}

export function useSavePaper() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { paperId: string; paperData: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.savePaper(params.paperId, params.paperData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['savedPapers'] });
    }
  });
}

export function useDeleteSavedPaper() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (paperId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteSavedPaper(paperId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['savedPapers'] });
    }
  });
}

export function useSubmitPracticeTest() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (params: { testId: string; answers: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitPracticeTest(params.testId, params.answers);
    }
  });
}

export function useGetUsageStats() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<string>({
    queryKey: ['usageStats'],
    queryFn: async () => {
      if (!actor) return '{}';
      return actor.getUsageStats();
    },
    enabled: !!actor && !actorFetching
  });
}

export function useGetGeneratedPapersCount() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['generatedPapersCount'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getGeneratedPapersCount();
    },
    enabled: !!actor && !actorFetching
  });
}

export function useGetPracticeAttemptsCount() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['practiceAttemptsCount'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getPracticeAttemptsCount();
    },
    enabled: !!actor && !actorFetching
  });
}
