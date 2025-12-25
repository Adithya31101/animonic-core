# **Animonic**

## **What is Animonic**

Animonic is a programmable animation engine for explaining technical systems using code.

Instead of designing animations visually or sequencing timelines, you write executable logic that describes how elements behave over time. The engine interprets this logic and renders interactive animations.

Animations in Animonic are programs.

## **The Vision**

Modern technical systems are dynamic, stateful, and concurrent. Most documentation is static.

Animonic exists to close that gap.

The long term vision is to make executable explanations a first class artifact, similar to code, tests, and documentation.

Animonic aims to become:

- A standard way to express interactive technical explanations

- A DSL that both humans and LLMs can write reliably

- A rendering engine that faithfully executes logic into visuals

- A bridge between documentation and understanding

## **Design Principles**

### **Logic First**

Animations are derived from logic, not timelines.

If an explanation has conditionals, branching, parallelism, or state, it should be expressed directly.

### **Deterministic Execution**

If the same event runs with the same state, the result must be identical.

There is no hidden timing or implicit ordering.

### **DSL Over Configuration**

The system favors a strict language over JSON or YAML configuration.

The parser should handle complexity, not the user or AI.

### **Tooling Friendly**

The DSL is designed to support:

- Static analysis

- Type checking

- Language servers

- AI generation

Ambiguity is avoided intentionally.

## **Core Concepts**

### **Scene**

A Scene is the root container.

A scene defines:

- Canvas dimensions (width and height)

- Visual elements (arrows, boxes, labels, etc.)

- Global data variables (state that persists across events)

- Event definitions (executable behavior)

Scenes are declarative and static.
All definitions are known at parse time.

### **Elements**

Elements are visual entities rendered on the canvas.

Each element:

- Has a unique identifier prefixed with #

- Exposes animatable attributes

- Can represent logical state visually

Example identifiers:

- #mainArrow

- #workerBox

- #channelLabel

Elements do not contain behavior.

### **Data Variables**

Data variables represent logical state.

They are referenced directly by name without prefixes.

Example:

```plain
counter = 0
isEnabled = true
```

Data drives control flow and animation decisions.

### **Events**

Events are executable programs.

An event:

- Is triggered by user interaction, another event, or automatically on scene load

- Executes instructions sequentially (unless within a parallel block)

- Can branch, loop, emit other events, or stop

- Can mutate both visual and data state

Events are the only place where behavior exists.
All animation logic and state changes happen within events.

## **The DSL**

### **High Level Structure**

```plain
scene Example {
  canvas { width: 800px, height: 600px }
  elements {
    #mainArrow = arrow { ... }
    #workerBox = box { ... }
  }
  data {
    int counter
    bool isEnabled = true
  }
  events {
    event onClick { ... }
    event processData { ... }
  }
}
```

The DSL is block based and uses {} explicitly.

Whitespace is not semantic.

## **Actions as Methods**

All actions are expressed as method calls.

This avoids natural language ambiguity and improves error reporting.

### **Chaining**

Certain actions support method chaining to build complete action configurations.

The `move` action requires chaining to be meaningful. A standalone `move(#element)` is incomplete and must be followed by a direction method (`.left()`, `.right()`, `.up()`, `.down()`) and optionally a duration.

Example:

```plain
move(#mainArrow).left(90px).duration(500ms)
```

Other actions like `wait()`, `emit()`, and `stop` are complete on their own and do not support chaining.

### **Units and Metrics**

Time-related values (duration, wait) default to milliseconds (`ms`) if no unit is specified.
Distance-related values (left, right, up, down, etc.) default to pixels (`px`) if no unit is specified.

You can explicitly specify units:

- Time: `500ms`, `1s`, `2.5s`
- Distance: `90px`, `100px`, `50%`

If no unit is provided, defaults apply:

- `duration(500)` is equivalent to `duration(500ms)`
- `left(90)` is equivalent to `left(90px)`

### **Attribute Assignment**

Visual attributes are set using assignment syntax.

Example:

```plain
#mainArrow.opacity = 1
#workerBox.color = "blue"
```

Attributes are statically known.

## **Control Flow**

### **Conditional Execution**

```plain
if (isEnabled) {
  emit(runTask)
} else {
  stop
}
```

Conditions are explicit and block scoped.
Data variables are referenced without prefixes. Elements (prefixed with #) cannot be used directly in conditionals.

### **Waiting**

```plain
wait(500ms)
wait(1s)
wait(500)  // defaults to 500ms
```

Wait pauses execution for the specified duration.
Time units default to milliseconds if omitted.

### **Parallel Execution**

```plain
parallel {
  move(#a).left(50px)
  move(#b).right(50px)
}
```

All blocks inside parallel execute concurrently.
Actions within the parallel block start simultaneously and run independently.

### **Event Emission**

```plain
emit(processData)
emit(spawnWorker)
```

Emitting an event schedules it for execution.
The event will run after the current event completes, unless executed within a parallel block.

### **Looping**

```plain
loop (10) {
  move(#element).left(10px)
  wait(100ms)
}

while (counter < 10) {
  counter = counter + 1
  emit(increment)
}
```

Loops allow repeated execution of blocks.
The `loop` construct repeats a fixed number of times.
The `while` construct repeats while a condition is true.

### **Stopping Execution**

```plain
stop
```

Stops the current event immediately.
No further instructions in the event will execute.

## **Example Event**

```plain
event executeFlow {
  #mainArrow.opacity = 1

  move(#mainArrow)
    .left(90px)
    .duration(400ms)

  if (hasWorker) {
    emit(spawnWorker)
    stop
  }
}
```

This event:

- Mutates visual state (sets opacity)
- Runs an animation (moves element)
- Branches based on data variable (`hasWorker`)
- Emits another event (`spawnWorker`)
- Stops conditionally

### **Event Triggering**

Events can be triggered in several ways:

**User Interaction:**

```plain
event onClick {
  // triggered when user clicks
}

event onHover {
  // triggered when user hovers
}
```

**Programmatic:**

```plain
event processData {
  emit(nextStep)  // triggers nextStep event
}
```

**Initial:**

```plain
event init {
  // automatically triggered when scene loads
}
```

## **Execution Model**

1.  Source is lexed into tokens
2.  Tokens are parsed into an AST
3.  The AST is statically validated
4.  Events are compiled into executable steps
5.  The runtime executes steps deterministically
6.  Rendering is delegated to the animation layer

Parsing and validation happen once.

Runtime execution is fast and predictable.

## **What Animonic Is Not**

- A general purpose programming language
- A visual animation editor
- A video creation tool
- A reactive UI framework

It is intentionally scoped.

## **Intended Users**

- Developers explaining systems
- Educators teaching concurrency and architecture
- OSS maintainers documenting internals
- AI agents generating explanations
- Technical writers who think in code

## **Long Term Goals**

- Formal DSL specification
- Language server support
- AI assisted authoring
- Embeddable runtime
- Open source ecosystem

## **Guiding Belief**

If a system can be explained, it can be executed.
Animonic makes explanations runnable.
