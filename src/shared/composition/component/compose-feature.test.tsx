import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ComposeFeature, createFeatureEntry, type FeatureComponent } from "./compose-feature";

type NameFeatureApi = {
  Name: () => React.ReactNode;
};

type FlagFeatureApi = {
  Flag: () => React.ReactNode;
};

const NameFeature: FeatureComponent<{ name: string }, NameFeatureApi> = ({ data, children }) =>
  children({
    Name: () => <span>{data.name}</span>,
  });

const FlagFeature: FeatureComponent<{ isFlagged: boolean }, FlagFeatureApi> = ({
  data,
  children,
}) =>
  children({
    Flag: () => <strong>{data.isFlagged ? "on" : "off"}</strong>,
  });

describe("ComposeFeature", () => {
  it("composes named feature render APIs", () => {
    const markup = renderToStaticMarkup(
      <ComposeFeature
        features={{
          Flag: createFeatureEntry(FlagFeature, { isFlagged: true }),
          Name: createFeatureEntry(NameFeature, { name: "이상해씨" }),
        }}
      >
        {({ Flag, Name }) => (
          <>
            <Name.Name />
            <Flag.Flag />
          </>
        )}
      </ComposeFeature>,
    );

    expect(markup).toBe("<span>이상해씨</span><strong>on</strong>");
  });
});
