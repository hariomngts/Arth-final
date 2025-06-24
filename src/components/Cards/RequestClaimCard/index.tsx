import {ICONS} from 'assets';
import {Column, H5, H7, H8, Row, Spacer, Svg, Touchable} from 'primitives';
import React from 'react';
import {memo, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {ClaimDataModal} from 'store/slices/claims/@types';
import Color from 'themes/colors';
import {vw} from 'themes/metrics';
import {CLAIMS_STATUS} from 'utils/enum';

const Card = memo(
  ({claimId, createDate, name, claimStatus}: ClaimDataModal) => {
    const [showFullText, setShowFullText] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const toggleShowFullText = () => {
      setShowFullText(prev => !prev);
    };
    const toggleIsOpen = () => {
      setIsOpen(prev => !prev);
    };
    let sampleText = `Dorem ipsum dolor sit amet, consectetur adipiscing elit. Nuncvulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos`;
    const buttonbg = () => {
      switch (claimStatus) {
        case CLAIMS_STATUS.UNDER_REVIEW:
          return Color.orangeWithOpecity(0.2);
        case CLAIMS_STATUS.APPROVED:
          return Color.lightGreen;
        case CLAIMS_STATUS.SUBMITTED:
          return Color.textBlue;
        case CLAIMS_STATUS.REJECTED:
          return Color.buttonOrange;
      }
    };
    const btnText = () => {
      switch (claimStatus) {
        case CLAIMS_STATUS.UNDER_REVIEW:
          return 'Under Review';
        case CLAIMS_STATUS.APPROVED:
          return 'Approved';
        case CLAIMS_STATUS.SUBMITTED:
          return 'Submitted';
        case CLAIMS_STATUS.REJECTED:
          return 'Rejected';
        default:
          return 'cancel';
      }
    };
    return (
      <View key={claimId}>
        <Touchable {...styles.arrowContainer} onPress={toggleIsOpen}>
          <Svg
            Component={ICONS.rightCircularArrow}
            style={{
              ...styles.arrowStyle,
              ...{transform: [{rotate: isOpen ? '-90deg' : '90deg'}]},
            }}
          />
        </Touchable>
        {isOpen ? (
          <View style={styles.fullCardStyle}>
            <Touchable {...styles.messageIconContainer}>
              <Svg Component={ICONS.messageClaim} style={styles.messageIcon} />
            </Touchable>
            <H5 semibold>Reason of the Relief Request</H5>
            <Row>
              <Svg Component={ICONS.calendar} style={styles.calendarIcon} />
              <Text style={[styles.subTitleText]}>{'21/05/2024'}</Text>
            </Row>
            <Row>
              <H8 semibold>Relief Request by:</H8>
              <Spacer smallest />
              <H8>Anish Kulkarni</H8>
            </Row>
            <Row>
              <H8 semibold>Phone Number:</H8>
              <Spacer smallest />
              <H8>+91-7474302974</H8>
            </Row>
            <Column>
              <H8 semibold>Description:</H8>
              <Spacer smallest />
              <H8>
                {showFullText ? sampleText : sampleText.slice(0, 150) + '...'}
                {'  '}
                <H8
                  color={Color.textBlue}
                  underline
                  onPress={toggleShowFullText}>
                  {showFullText ? 'Show Less' : 'View All'}
                </H8>
              </H8>
            </Column>
            <H5 semibold>List of Documents submitted:</H5>
            <Row justifyContent="space-between">
              <Row gap={vw(8)}>
                <Svg Component={ICONS.pdfIcon} style={styles.pdfIcon} />
                <H7>PDF 1</H7>
              </Row>
              <Row gap={vw(8)}>
                <Touchable>
                  <Svg Component={ICONS.greyEye} style={styles.pdfIcon} />
                </Touchable>
                <Touchable>
                  <Svg Component={ICONS.trash} style={styles.pdfIcon} />
                </Touchable>
              </Row>
            </Row>
            <Row justifyContent="space-between" marginTop={vw(4)}>
              <Row gap={vw(8)}>
                <Svg Component={ICONS.pdfIcon} style={styles.pdfIcon} />
                <H7>PDF 1</H7>
              </Row>
              <Row gap={vw(8)}>
                <Touchable>
                  <Svg Component={ICONS.greyEye} style={styles.pdfIcon} />
                </Touchable>
                <Touchable onPress={() => {}}>
                  <Svg Component={ICONS.trash} style={styles.pdfIcon} />
                </Touchable>
              </Row>
            </Row>
            <Touchable
              onPress={() => {}}
              marginTop={vw(10)}
              backgroundColor={buttonbg()}
              borderRadius={vw(6)}
              borderWidth={claimStatus === CLAIMS_STATUS.UNDER_REVIEW ? 1 : 0}
              borderStyle={
                claimStatus === CLAIMS_STATUS.UNDER_REVIEW ? 'dashed' : 'solid'
              }
              borderColor={Color.orange}
              alignItems="center"
              justifyContent="center"
              height={vw(35)}>
              <H7
                color={
                  claimStatus === CLAIMS_STATUS.UNDER_REVIEW
                    ? Color.orange
                    : Color.white
                }
                bold>
                {btnText()}
              </H7>
            </Touchable>
            {claimStatus === CLAIMS_STATUS.REJECTED && (
              <Touchable alignItems="center" alignSelf="flex-end">
                <H8 color={Color.textBlue}>View Reason</H8>
              </Touchable>
            )}
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={toggleIsOpen}
            style={styles.cardStyle}>
            <Column gap={vw(5)}>
              <Text style={[styles.titleText]}>{name}</Text>
              <Row>
                <Svg Component={ICONS.calendar} style={styles.calendarIcon} />
                <Text style={[styles.subTitleText]}>{createDate}</Text>
              </Row>
            </Column>
          </TouchableOpacity>
        )}
      </View>
    );
  },
);

export default Card;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Color.white,
  },
  innerContainer: {
    paddingHorizontal: vw(23),
  },
  headerText: {
    fontSize: vw(28),
    fontWeight: '600',
    marginLeft: vw(23),
    color: Color.black,
  },
  titleText: {
    fontSize: vw(16),
    fontWeight: '700',
    color: Color.black,
  },
  subTitleText: {
    fontSize: vw(14),
    fontWeight: '400',
    color: '#5F5F5F',
  },
  arrowStyle: {
    height: vw(24),
    width: vw(24),
    position: 'absolute',
    right: vw(18),
  },
  fullCardStyle: {
    paddingHorizontal: vw(13),
    paddingVertical: vw(20),
    borderRadius: vw(12),
    gap: vw(10),
    marginVertical: vw(20),
    backgroundColor: Color.grey4,
  },
  cardStyle: {
    flexDirection: 'row',
    gap: vw(14),
    alignItems: 'center',
    marginVertical: vw(20),
    backgroundColor: Color.grey4,
    padding: vw(12),
    width: '100%',
    borderRadius: vw(10),
  },
  cardIcon: {
    height: vw(45),
    width: vw(45),
  },
  calendarIcon: {
    height: vw(15),
    width: vw(15),
    marginRight: vw(5),
  },
  pdfIcon: {
    height: vw(26),
    width: vw(26),
  },
  messageIconContainer: {
    position: 'absolute',
    top: vw(60),
    right: vw(10),
  },
  messageIcon: {
    height: vw(40),
    width: vw(40),
  },
  arrowContainer: {
    position: 'absolute',
    top: vw(41),
    right: vw(0),
    zIndex: 10,
  },
});
