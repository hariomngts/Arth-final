import {
  getCompanyApi,
  getPositionApi,
  getSectorApi,
} from 'apiServices/modules/detailFormApi';
import RenderList from 'components/BottomSearchSheet/RenderList';
import {BaseInput} from 'components/Inputs';
import {useDebounce} from 'hooks/debounce';
import {Column, H1, H6, Row, Spacer} from 'primitives';
import React, {useCallback, useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
interface propType {
  label: string;
  sector?: string;
  onSelect: (item: string) => void;
}
const RenderBottomSheet = ({label, onSelect = () => {}, sector}: propType) => {
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>([]);
  const {debounce} = useDebounce();
  const handleOnSelect = (item: any) => {
    setSelected(item);
    onSelect(item);
  };
  const _renderItem = useCallback(
    ({item, index}: {item: unknown; index: number}) => {
      return (
        <RenderList
          dataArray={filteredData}
          item={item}
          index={index}
          selected={selected}
          handleSelectedItems={() => handleOnSelect(item)}
        />
      );
    },
    [selected],
  );

  const EmptyComponent = () => {
    return <H1 center>No result to show</H1>;
  };
  async function getApi(val: string) {
    try {
      if (label === 'Sector') {
        let response = await getSectorApi(val);
        console.log('response Hariom', response);
        setFilteredData(response.data.data);
      } else if (label === 'Company') {
        let response = await getCompanyApi({
          sector,
          search: val,
        });
        setFilteredData(response.data.data);
      } else {
        let response = await getPositionApi({
          sector,
          search: val,
        });
        setFilteredData(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleSearch = (value: string) => {
    setSearch(value);
    debounce(() => {
      !!value && getApi(value);
    }, 600);
  };

  useEffect(() => {
    getApi('');
  }, [getApi]);
  return (
    <Column>
      <Row>
        <H6>{label}</H6>
      </Row>
      <>
        <Spacer />
        <BaseInput
          label={'Search'}
          value={search}
          onChangeText={handleSearch}
        />
      </>
      <Spacer medium />
      <FlatList
        bounces={false}
        data={filteredData}
        scrollEnabled={false}
        renderItem={_renderItem}
        ListEmptyComponent={EmptyComponent}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => JSON.stringify(item?.title)}
        contentContainerStyle={[{gap: 10}]}
      />
    </Column>
  );
};

export default RenderBottomSheet;

const styles = StyleSheet.create({});
