import { renderToStaticMarkup } from "react-dom/server";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";
import { FormCheckboxField } from "./form-checkbox-field";
import { FormTextField } from "./form-text-field";

type FilterForm = {
  query: string;
  showBookmarksOnly: boolean;
};

function FilterFormHarness() {
  const form = useForm<FilterForm>({
    defaultValues: {
      query: "피카츄",
      showBookmarksOnly: true,
    },
  });

  return (
    <form>
      <FormTextField control={form.control} label="검색어" name="query" />
      <FormCheckboxField control={form.control} label="북마크만 보기" name="showBookmarksOnly" />
    </form>
  );
}

describe("shared form fields", () => {
  it("renders typed react-hook-form fields from a model path", () => {
    const markup = renderToStaticMarkup(<FilterFormHarness />);

    expect(markup).toContain("검색어");
    expect(markup).toContain('name="query"');
    expect(markup).toContain('value="피카츄"');
    expect(markup).toContain("북마크만 보기");
  });
});
