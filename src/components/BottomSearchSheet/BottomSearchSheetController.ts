import {
  getCompanyApi,
  getPositionApi,
  getSectorApi,
} from 'apiServices/modules/detailFormApi';
import {CustomModalWrapperProps} from 'components/ModalWrapper/@types';
import {useDebounce} from 'hooks/debounce';
import {
  Ref,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

export const useBottomSearchSheetController = (
  ref: Ref<unknown> | undefined,
  data: any,
  initalValue: any,
  header?: string,
) => {
  const bottomSearchSheetRef = useRef<CustomModalWrapperProps | null>(null);
  const [search, setSearch] = useState('');
  const [filteredData, setFilteredData] = useState(data);
  const [selected, setSelected] = useState<any>([]);

  useLayoutEffect(() => {
    setSelected(
      initalValue !== null ? initalValue?.map((item: any) => item) : [],
    );

    return () => {};
  }, [initalValue, data]);

  const {debounce} = useDebounce();

  async function getSectors(val: string) {
    try {
      if (header === 'Sector') {
        let response = await getSectorApi(val);
        setFilteredData(response.data);
      } else if (header === 'Companies') {
        let response = await getCompanyApi(val);
        setFilteredData(response.data);
      } else {
        let response = await getPositionApi(val);
        setFilteredData(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getCompanies() {}

  async function getRoles() {}

  useEffect(() => {
    if (data && data?.length > 0) {
      setFilteredData([...data]);
    }
  }, [data]);

  const handleSearch = (text: string) => {
    setSearch(text);
    debounce(() => {
      !!text && getSectors(text);
    }, 600);
    const filteredItems = data?.[0]?.name
      ? data.filter((item: any) => {
          return item?.name?.toLowerCase().includes(text.toLowerCase());
        })
      : data.filter((item: any) => {
          return item?.title?.toLowerCase().includes(text.toLowerCase());
        });
    console.log('Filtered items', filteredItems, text);
    if (filteredItems?.length > 0) setFilteredData([...filteredItems]);
  };

  const onClosePress = () => {
    console.log('onClosePress');
    // setSearch('');
    bottomSearchSheetRef?.current?.hide &&
      bottomSearchSheetRef?.current?.hide();
  };

  useImperativeHandle(ref, () => ({
    show: bottomSearchSheetRef?.current?.show,
    hide: bottomSearchSheetRef?.current?.hide,
  }));

  const handleSelectedItems = (data: any) => {
    setSelected(data);
    onClosePress();
  };

  const resetSearchField = (value = '') => {
    setSearch(value);
  };
  return {
    bottomSearchSheetRef,
    onClosePress,
    selected,
    search,
    handleSelectedItems,
    handleSearch,
    filteredData,
    resetSearchField,
  };
};
