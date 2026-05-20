import { Image, StyleSheet, View } from "react-native";
import SafeAreaWrapper from "../../../SafeArea/SafeAreaWrapper ";
import LeftBtnAndTitleHeader from "../../Common/LeftBtnAndTitleHeader";
import { vScale } from "../../../Normalization";
import { useMainContext } from "../../../contexts/MainContext ";
import { SELECTBLACK } from "../../../color";
import { Svg, Defs, Rect, Mask, Circle } from "react-native-svg";

const ProfileSettingPage = () => {
  const { mainProfileData } = useMainContext();

  return (
    <SafeAreaWrapper>
      <View style={styles.settingHeaderWrap}>
        <LeftBtnAndTitleHeader title={"프로필 사진 설정"} />
      </View>
      <View style={styles.settingMainWrap}>
        <View style={styles.settigMainShadowBox}>
          <View style={[styles.settingMainShadowTop, styles.shadowCon]}></View>
          <View style={[styles.settingMainShadowCenter]}>
            <View style={[styles.MainShadowLeft, styles.shadowCon]}></View>
            <View style={styles.MainShadowCenter}>
              <View style={{ aspectRatio: 1 }}>
                <Svg height="90%" width="90%" viewBox="0 0 100 100">
                  <Defs>
                    <Mask id="mask" x="0" y="0" height="100%" width="100%">
                      <Rect height="100%" width="100%" fill="#fff" />
                      <Circle r="50" cx="50" cy="50" />
                    </Mask>
                  </Defs>
                  <Rect
                    height="100%"
                    width="100%"
                    fill="rgba(0, 0, 0, 0.4)"
                    mask="url(#mask)"
                    fill-opacity="0"
                  />
                </Svg>
              </View>
            </View>
            <View style={[styles.MainShadowRight, styles.shadowCon]}></View>
          </View>
          <View
            style={[styles.settingMainShadowBottom, styles.shadowCon]}
          ></View>
        </View>
        <View style={styles.settingMainImageBox}>
          <Image
            style={styles.settingMainImage}
            source={{ uri: mainProfileData.data.profileImage }}
          />
        </View>
      </View>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  settingHeaderWrap: {
    paddingLeft: 30,
  },
  settingMainWrap: {
    width: "100%",
    height: 312,
    marginTop: 29,
  },
  settingMainImageBox: {
    width: "100%",
    height: "100%",
    paddingVertical: 20,
  },
  settingMainImage: {
    width: "100%",
    height: "100%",
    resizeMode: "stretch",
  },
  settigMainShadowBox: {
    width: "100%",
    height: "100%",

    position: "absolute",
    zIndex: 100,
  },

  shadowCon: {
    backgroundColor: SELECTBLACK,
    opacity: 0.4,
  },
  settingMainShadowTop: {
    height: 20,
    width: "100%",
  },
  settingMainShadowCenter: {
    width: "100%",
    height: 272,
    flexDirection: "row",
    position: "relative",
  },
  MainShadowLeft: {
    width: 47,
    height: "100%",
  },
  MainShadowCenter: {
    flex: 1,

    overflow: "hidden",
  },
  MainShadowRight: {
    width: 47,
    height: "100%",
  },
  settingMainShadowBottom: {
    height: 20,
    width: "100%",
  },
  centerHideTopLeft: {
    width: 100,
    height: 100,
    position: "absolute",
    left: -30,
    top: 10,
  },
  mainShadowItem: {
    width: "100%",
    paddingVertical: 10,
    borderRadius: 5,
    height: 100,
    zIndex: 100,
  },
});

export default ProfileSettingPage;
