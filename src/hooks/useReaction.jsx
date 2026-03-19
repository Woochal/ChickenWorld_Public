import { useRecoilState } from 'recoil';
import { isLoggedInRecoil } from '../Atom/LoginAtom';
import { useMutation, useQueryClient } from '@tanstack/react-query';

/**
 * 사용자 반응(좋아요/싫어요) 처리 훅
 *
 * React Query의 낙관적 업데이트를 활용
 */
const useReaction = (itemData, setIsModalOpen, apiFunction, queryKey, options = {}) => {
  const {
    countField = 'likes',
    stateField = 'isLiked',
  } = options;

  const [isLoggedIn] = useRecoilState(isLoggedInRecoil);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (itemId) => apiFunction(itemId),

    onMutate: async (itemId) => {
      await queryClient.cancelQueries(queryKey);
      const previousData = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, (old) => {
        if (!old || !old.pages) return old;

        return {
          pages: old.pages.map((page) =>
            page.map((item) => {
              if (item.id === itemId) {
                return {
                  ...item,
                  [countField]: item[stateField] ? item[countField] - 1 : item[countField] + 1,
                  [stateField]: !item[stateField],
                };
              }
              return item;
            })
          ),
          pageParams: old.pageParams,
        };
      });

      return { previousData };
    },

    onError: (err, itemId, context) => {
      queryClient.setQueryData(queryKey, context.previousData);
      console.error('Reaction update failed:', err);
    },

    onSuccess: () => {
      queryClient.invalidateQueries(queryKey);
    },
  });

  const handleClick = () => {
    if (!isLoggedIn) {
      setIsModalOpen(true);
      return;
    }

    mutation.mutate(itemData.id);
  };

  return handleClick;
};

export default useReaction;
