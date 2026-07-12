import { StyleSheet, View } from "react-native"
import Svg, { Path } from "react-native-svg"

import { Text } from "@/components/Text"
import { useAppTheme } from "@/theme/context"
import { spacing } from "@/theme/spacing"

const ARROW =
  "M385.676 37.231c-33.806 8.517-61.216 32.263-97.387 32.491-2.349-14.108 5.676-19.572 13.811-19.311 11.518.371 20.012-4.975 29.12-9.576 16.893-8.534 33.537-17.573 50.21-26.538 15.525-8.351 21.775-5.419 23.252 11.588 1.983 22.776 3.673 45.573 5.358 68.373.326 4.389.049 8.827.049 13.864-14.32-6.091-15.105-8.314-21.571-58.984-3.807 3.6-7.04 6.038-9.515 9.092-46.945 57.787-106.845 90.909-181.7 95.359-32.006 1.9-62.807-2.471-89.411-22.035-7.386-5.431-14.258-4.992-22.06-3.355a130.57 130.57 0 0 1-69.582-4.157A46.15 46.15 0 0 1 0 114.502c29.238 4.137 57.885 11.514 87.77.713-2.024-3.892-3.73-7.288-5.533-10.631C65.963 74.42 70.914 40.902 95.258 16.523c21.363-21.384 51.179-22.08 71.708-1.673 23.029 22.89 23.774 55.658.79 76.471-8.106 7.341-18.139 12.634-27.56 18.42-5.395 3.314-11.327 5.745-18.623 9.369 12.968 11.335 27.23 15.325 42.026 17.1 58.28 7.019 111.694-6.816 159.649-40.174 15.451-10.749 29.063-24.25 42.967-37.083 7.109-6.567 13.013-14.442 19.462-21.726M88.515 75.291c3.465 6.987 8.318 18.139 14.56 28.452 1.669 2.765 8.3 5.093 11.392 4.015 18.452-6.457 36.5-14.173 49.416-29.8 11.608-14.047 9.8-34.869-3.795-49.734-13-14.21-30.378-16.97-45.479-6.282C98.148 33.587 90.587 50.39 88.515 75.291"

export function SessionLastHint() {
  const {
    theme: { colors },
  } = useAppTheme()

  return (
    <View style={styles.cluster} pointerEvents="none">
      <Svg width={36} height={14} viewBox="0 0 410 154" style={styles.arrow}>
        <Path d={ARROW} fill={colors.textDim} />
      </Svg>
      <Text
        tx="wheelScreen:lastSession"
        size="xxs"
        weight="medium"
        style={[styles.caption, { color: colors.textDim }]}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  arrow: {
    transform: [{ rotate: "-33deg" }],
    transformOrigin: "right center",
  },
  caption: {
    fontSize: 11,
    lineHeight: 14,
    marginTop: spacing.md,
  },
  cluster: {
    alignItems: "flex-end",
    display: "flex",
    position: "absolute",
    right: spacing.xl,
    top: -6,
    zIndex: 5,
  },
})
