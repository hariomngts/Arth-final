import React, { useEffect, useRef, useState } from 'react';
import { Animated, FlatList } from 'react-native';

import Logger from 'service/logger';
import { escapeRegExp } from 'utils/regex';
import { Data } from 'components/BottomSheets/Search/@types';

/**
 * Every item is an object { value, label }
 *
 * @param  {array} items
 * @returns {object}
 */
function useListFiltering(items: Data[]) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState(items);

  const resetSearchQuery = () => setSearchQuery('');

  useEffect(() => {
    const q = new RegExp(escapeRegExp(searchQuery.trim()), 'i');
    const newList = items.filter((i) => {
      if (searchQuery === '') {
        return true;
      }
      return q.test(i.name) || q.test(i?.dial_code) || q.test(i?.code);
    });
    setFilteredItems(newList);
  }, [searchQuery, items]);

  return {
    searchQuery,
    filteredItems,
    setSearchQuery,
    resetSearchQuery,
  };
}

function useFocusListIndex({
  animated = true,
  viewPosition = 0.5,
  timeout = 0,
} = {}) {
  const timeoutRef = useRef<NodeJS.Timeout>();

  const focusListIndex = (
    flatListRef: React.RefObject<FlatList<any> | Animated.FlatList>,
    index: number,
    items: any,
    { cb }: { cb?: () => void } = {},
  ) => {
    try {
      if (index < 0) {
        return;
      }

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        try {
          flatListRef?.current?.scrollToIndex({
            animated,
            index,
            viewPosition,
          });
          if (cb) {
            cb();
          }
        } catch (err) {
          Logger.error(err);
        }
      }, timeout);
    } catch (err) {
      Logger.error(err);
    }
  };

  return {
    focusListIndex,
  };
}

export { useListFiltering, useFocusListIndex };
