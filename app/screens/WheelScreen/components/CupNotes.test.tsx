import { NavigationContainer } from "@react-navigation/native"
import { fireEvent, render } from "@testing-library/react-native"

import type { Cup } from "@/features/tasting"
import { ThemeProvider } from "@/theme/context"

import { CupNotes } from "./CupNotes"

// ponytail: setup mocks Image as a plain object; Icon needs a stub in unit tests.
jest.mock("@/components/Icon", () => {
  const React = require("react")
  const { View } = require("react-native")
  return {
    Icon: () => React.createElement(View),
    PressableIcon: () => React.createElement(View),
    iconRegistry: {},
  }
})

const emptyCup: Cup = { paths: [] }

describe("CupNotes", () => {
  it("calls onCommit when Save is pressed while the drawer is closed", () => {
    const onCommit = jest.fn()

    const { getByLabelText } = render(
      <ThemeProvider>
        <NavigationContainer>
          <CupNotes
            cup={emptyCup}
            noteCount={2}
            drawerOpen={false}
            onToggleDrawer={jest.fn()}
            onCommit={onCommit}
            onRemove={jest.fn()}
            onDiscard={jest.fn()}
          />
        </NavigationContainer>
      </ThemeProvider>,
    )

    fireEvent.press(getByLabelText("wheelScreen:commitTasting"))

    expect(onCommit).toHaveBeenCalledTimes(1)
  })

  it("shows the note count on the open zone", () => {
    const { getByLabelText } = render(
      <ThemeProvider>
        <NavigationContainer>
          <CupNotes
            cup={emptyCup}
            noteCount={3}
            drawerOpen={false}
            onToggleDrawer={jest.fn()}
            onCommit={jest.fn()}
            onRemove={jest.fn()}
            onDiscard={jest.fn()}
          />
        </NavigationContainer>
      </ThemeProvider>,
    )

    // ponytail: i18n mock drops txOptions; count is exposed via accessibilityValue.
    expect(getByLabelText("wheelScreen:cupWithCount").props.accessibilityValue).toEqual({
      text: "3",
    })
  })
})
