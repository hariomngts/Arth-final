/* eslint-disable react-hooks/exhaustive-deps */
import { styles } from './styles';
import Color from 'themes/colors';
import React, { useState } from 'react';
import { SCREEN_WIDTH, normalize } from 'themes/metrics';
import { Column, H4, H7, H9, Image, Row } from 'primitives';
import { ImageSliderProps, dataItemProps } from './@types';
import Carousel, { Pagination } from 'react-native-snap-carousel';

const ImageSlider = (props: ImageSliderProps) => {
  const [active, setActive] = useState(0);
  const {
    data,
    customDotView,
    itemWidth = 1,
    activeDotStyle,
    inactiveDotStyle,
    dotContainerStyle,
    getItem = () => {},
    itemContainerStyle,
    inactiveSlideOpacity,
    containerCustomStyle,
    inactiveDotOpacity = 1,
    autoplayInterval = 4000,
    screenWidth = SCREEN_WIDTH,
  } = props;

  React.useEffect(() => {
    getItem(active);
  }, [active]);

  const renderItem = ({ item }: dataItemProps) => {
    const { illustration, title, subtitle } = item;
    return (
      <Column {...itemContainerStyle}>
        <Image
          source={illustration}
          iconStyle={{
            width: '100%',
            height: undefined,
            aspectRatio: 428 / 333,
          }}
        />
        <Column center paddingHorizontal={normalize(40)}>
          <H4 bold textAlign='center' color={Color.textBlue}>
            {title}
          </H4>
          <H7 {...styles.textStyle}>{subtitle}</H7>
        </Column>
      </Column>
    );
  };

  const renderDots = (activeIndex: number, total: number) => {
    return (
      <Column>
        {customDotView ? (
          <Row {...styles.customDotContainer}>
            <Column {...styles.customDotStyle} />
            <Column {...styles.valueContainer} center>
              <H9 {...styles.valueStyle} bold>{`${
                activeIndex + 1
              }/${total}`}</H9>
            </Column>
            <Column {...styles.customDotStyle} />
          </Row>
        ) : null}
      </Column>
    );
  };

  const pagination = () => {
    const extraProps = customDotView ? { renderDots } : {};
    return (
      <Pagination
        activeDotIndex={active}
        animatedDuration={50}
        dotColor={Color.hotPink}
        dotsLength={data?.length}
        dotContainerStyle={{ top: '-3%' }}
        containerStyle={dotContainerStyle}
        inactiveDotOpacity={inactiveDotOpacity}
        dotStyle={[styles.dotStyle, activeDotStyle]}
        inactiveDotStyle={[styles.inactiveDot, inactiveDotStyle]}
        inactiveDotColor={Color.bluishGrey}
        {...extraProps}
      />
    );
  };

  const onSnapToItem = (index: number) => {
    setActive(index);
  };

  return (
    <>
      <Carousel
        loop
        autoplay
        data={data}
        firstItem={active}
        renderItem={renderItem}
        sliderWidth={screenWidth}
        onSnapToItem={onSnapToItem}
        autoplayInterval={autoplayInterval}
        itemWidth={screenWidth / itemWidth}
        containerCustomStyle={containerCustomStyle}
        inactiveSlideOpacity={inactiveSlideOpacity}
      />
      {pagination()}
    </>
  );
};

export default ImageSlider;
