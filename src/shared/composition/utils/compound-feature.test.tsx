import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { type CompoundFeature, createCompoundFeature, createLeaf } from "./compound-feature";

type Todo = {
  id: string;
  name: string;
  body: string;
  isDone: boolean;
};

type TodoIdBadgeProps = {
  className?: string;
};

const TodoCompound = createCompoundFeature<Todo>("TodoFeature.Todo")((leaf) => ({
  Body: leaf({
    data: ["body"],
    component: ({ data }) => {
      data.body.toUpperCase();
      // @ts-expect-error undeclared data fields are not exposed to the leaf component
      data.name;

      return <p>{data.body}</p>;
    },
  }),
  IdBadge: leaf<TodoIdBadgeProps>()({
    data: ["id"],
    component: ({ data, props }) => <span className={props.className}>{data.id}</span>,
  }),
  Status: leaf({
    data: ["isDone"],
    component: ({ data }) => <strong>{data.isDone ? "done" : "open"}</strong>,
  }),
}));

const createTodoLeaf = createLeaf<Todo>();

const todoBodyLeaf = createTodoLeaf({
  data: ["body"],
  component: ({ data }) => <p>{data.body}</p>,
});

const todoIdBadgeLeaf = createTodoLeaf<TodoIdBadgeProps>()({
  data: ["id"],
  component: ({ data, props }) => <span className={props.className}>{data.id}</span>,
});

const TodoStandaloneLeafCompound = createCompoundFeature<Todo>("TodoFeature.StandaloneTodo")({
  Body: todoBodyLeaf,
  IdBadge: todoIdBadgeLeaf,
});

describe("createCompoundFeature", () => {
  it("renders typed compound leaves from partial data", () => {
    type TodoPreview = Omit<Todo, "body">;

    const todoPreview = {
      id: "todo-1",
      isDone: false,
      name: "타입 정리",
    } satisfies TodoPreview;

    const markup = renderToStaticMarkup(
      <TodoCompound.Feature data={todoPreview}>
        {(TodoFeature) => (
          <>
            <TodoFeature.IdBadge className="badge" />
            <TodoFeature.Status />
          </>
        )}
      </TodoCompound.Feature>,
    );

    expect(markup).toContain("todo-1");
    expect(markup).toContain("open");
  });

  it("marks provider, context, and leaf components with generated display names", () => {
    expect(TodoCompound.Feature.displayName).toBe("TodoFeature.Todo.Feature");
    expect(TodoCompound.Context.displayName).toBe("TodoFeature.Todo.Context");
    expect(TodoCompound.compound.Body.displayName).toBe("TodoFeature.Todo.Body");
    expect(TodoCompound.compound.IdBadge.displayName).toBe("TodoFeature.Todo.IdBadge");
  });

  it("composes standalone leaf definitions", () => {
    const todo = {
      body: "본문",
      id: "todo-1",
      isDone: true,
      name: "타입 정리",
    } satisfies Todo;

    const markup = renderToStaticMarkup(
      <TodoStandaloneLeafCompound.Feature data={todo}>
        {(TodoFeature) => (
          <>
            <TodoFeature.IdBadge className="badge" />
            <TodoFeature.Body />
          </>
        )}
      </TodoStandaloneLeafCompound.Feature>,
    );

    expect(markup).toContain("todo-1");
    expect(markup).toContain("본문");
    expect(TodoStandaloneLeafCompound.compound.Body.displayName).toBe(
      "TodoFeature.StandaloneTodo.Body",
    );
  });

  it("rejects undeclared model keys and unavailable partial data leaves", () => {
    type TodoPreview = Omit<Todo, "body">;

    const todoPreview = {
      id: "todo-1",
      isDone: false,
      name: "타입 정리",
    } satisfies TodoPreview;

    createCompoundFeature<Todo>("TodoFeature.Invalid")((leaf) => ({
      Broken: leaf({
        // @ts-expect-error data keys must belong to the model
        data: ["missing"],
        component: () => null,
      }),
    }));

    createTodoLeaf({
      // @ts-expect-error standalone leaf data keys must belong to the model
      data: ["missing"],
      component: () => null,
    });

    <TodoCompound.Feature data={todoPreview}>
      {(TodoFeature) => (
        <>
          <TodoFeature.IdBadge />
          {/* @ts-expect-error preview data does not include body */}
          <TodoFeature.Body />
        </>
      )}
    </TodoCompound.Feature>;
  });

  it("exposes helper types for feature-local aliases", () => {
    type TodoData = CompoundFeature.Data<typeof TodoCompound>;
    type TodoApi<TData extends TodoData> = CompoundFeature.Api<typeof TodoCompound, TData>;

    const todo = {
      body: "본문",
      id: "todo-1",
      isDone: true,
      name: "타입 정리",
    } satisfies TodoData;

    <TodoCompound.Feature data={todo}>
      {(TodoFeature: TodoApi<typeof todo>) => <TodoFeature.Body />}
    </TodoCompound.Feature>;
  });
});
