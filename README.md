# Learn React

React tutorial and more!

## Purpose

This is a personal project intended to help me learn React. I decided to use the next.js framework for a node based
service, as this would provide experience with modern web development tools.

## Structure

This project mirrors the [`Learn React`](https://react.dev/learn) documentation.
The structure of the project is defined in a [JSON file](app/apps.json), which has the following format:

<pre>
Parts
  └─ Sections
         └─ Apps
</pre>

where a `part` is one of either `Get Started` or `Learn React`. These `parts` are then split into categories defined
here as `sections`, which are then split into categories once more here defined as `apps`.

For example: [State as a Snapshot](https://react.dev/learn/state-as-a-snapshot) is found by navigating from Learn React
to Adding Interactivity to State as a Snapshot. In this project's terms, Learn React is the `part`, Adding Interactivity
is the `section`, and State as a Snapshot is the `app`. Each `app` is a JSON object with a `name` and `location`,
where `location` is the url to the `app` relative to the root of the pages router in Next.js.

### Menu Page

After writing a few `apps`, I created a menu page where the layout represents the structure of both the React
documentation and my project for easy navigation.

### App Structure

Most of the `apps` were done following along with the documentation, which usually provides some sort of code examples.
Many of these examples were descriptions of functionality, meant to be read and understood as part of a fully functional
page. The examples which were fully functional were copied over and the ones that lacked full functionality were
expanded upon to be fully functional.

The end result of each `app` was the last part of the examples demonstrated in the documentation for which the `app`
referenced.

#### App Content

Increasingly, I felt that the main idea of each example wasn't conveyed by a functional end result. Therefore, I began
finding ways to display or provide functionality which would communicate to the user the idea being presented in the
example. For example: if a certain implementation was supposed to be more efficient, I would write components which kept
record of the time needed to run or the number of redraws done and then provide this information through other
components to the UI.

### Lessons Navbar

Beginning with Learn React > Escape Hatches > You Might Not Need an Effect, I created a navbar which would allow
navigation through all the parts of a single `app`. This way, all the pieces along the way would be viewable and give a
better picture of the full idea being represented.

It also provided an excuse to learn how to make a navbar.

#### Navbar Structure

Just as the main project had a structure of `parts` > `sections` > `apps`, the navbar provided an additional level of
classification for the series of steps within an `app`. This additional structure is
<pre>
Lessons = Apps
  └─ Sublessons
</pre>

To represent this structure, each folder of the pages router in Next.js had a single `index.jsx|tsx` which defined an
array of its `sublessons`. Each `sublesson` is defined by an `Object`.

## Sublessons

### Structure

All `sublessons` are of the type
<pre>
type sublessonType = {
    id: number
    title: string
    component?: JSXElementConstructor 
    url?: string
    experimental?: boolean
    usesTailwind?: boolean
}
</pre>

id
: Incrementing identifier.

title
: Name of the sublesson.

component
: The actual component of the sublesson.

url
: If the sublesson is a `ReadingLesson`, a url can be passed to allow a button linking the page of the React
documentation.

experimental
: The sublesson requires the use of an experimental version of React. Most of the `sublessons` needing this use an
experimental feature called `useEffectEvent`. Each are fully implemented, but are hidden behind a page denoting them as
experimental.

usesTailwind
: Whether the component uses tailwind. Some of the earlier `sublessons` were implemented before my use of tailwind, and
needed special considerations to utilize the css provided by the React documentation.

### Sublesson Components

There are a few special `sublesson` components:

- Blank
- Experimental
- ReadingLesson

#### Blank

A `Blank` subcomponent is a sort of 404 page for the app. The page is used when an `app` in the page router leads to
somewhere where the component is not defined or has other issues leading to the component being unable to load.

#### Experimental

Some `sublessons` require experimental features that are not in the current react version. This component renders a page
instructing the user that the `sublesson` they have selected is one of these and is not loadable.

#### ReadingLesson

Some `sublessons` in the React documentation don't provide any code examples, or are more of a concept to read than a
demonstrable page. I have classified these as reading lessons which have the option to link to the React documentation
covering the concepts relevant to the selected `sublesson`.

## Tailwind

At a later point in the project, I wanted to utilize CSS to get more familiar with designing these increasingly
complicated webapps. I found that the next.js framework I was using had something called tailwind managing CSS, so I
took that opportunity to learn tailwind and started designing all the `apps` from there on.

For component libraries, I use [daisyUI](https://daisyui.com)  and [headless ui](https://headlessui.com).

## Next.js

For a framework I chose to use [Next.js](https://nextjs.org), since it is a modern framework which has great support
for [React](https://react.dev).

Since I was focusing on learning React, I decided to use the simpler pages router. My usage varies a little from the
usual layout, since I am writing fully encapsulated `apps` rather than a single page app. To that end, I use the
following hierarchy:

```
📦 learn-react                           // main project
├── 📂 app                               // files for app
├── 📂 components                        // common components
├── 📂 modules
│   │   └── ...                          // this directory mimics the pages directory structure
│   │                                       and provide the source used for each sublesson
├── 📂 pages                             // index components that follows the React documentation
│   ├── 📂 api                           // apis
│   ├── 📂 get-started
│   │   └── 📂 quick-start
│   │       ├── 📂 product-stock
│   │       └── 📂 ttt
│   └── 📂 learn-react
│       ├── 📂 describe-ui
│       │   ├── 📂 cond-rend
│       │   ├── 📂 first-comp
│       │   ├── 📂 import-export
│       │   ├── 📂 jsx-curly
│       │   ├── 📂 jsx-markup
│       │   ├── 📂 lists
│       │   ├── 📂 props
│       │   └── 📂 purity
│       ├── 📂 escape-hatches
│       │   ├── 📂 effects
│       │   ├── 📂 lifecycle
│       │   ├── 📂 need-effect
│       │   ├── 📂 refs
│       │   ├── 📂 refs-dom
│       │   ├── 📂 removing
│       │   ├── 📂 reusing
│       │   └── 📂 separating
│       ├── 📂 interactivity
│       │   ├── 📂 events
│       │   ├── 📂 queueing
│       │   ├── 📂 render
│       │   ├── 📂 snapshot
│       │   ├── 📂 state
│       │   ├── 📂 update-arrays
│       │   └── 📂 update-objects
│       └── manage-state
│           ├── 📂 context
│           ├── 📂 preserve-reset
│           ├── 📂 reacting
│           ├── 📂 reducer
│           ├── 📂 scaling
│           ├── 📂 sharing-state
│           └── 📂 state-structure
├── 📂 public                            // pictures and sfx
│   ├── 📂 images
│   └── 📂 sounds
└── 📂 types                             // typescript types
```

## Showcase

Some of the `sublessons` had a lot of extra work done and are the best examples of what I've accomplished.

- [Chains of computations](https://learn-react-emilylockhart.vercel.app/learn-react/escape-hatches/need-effect)
- [Notifying parent components about state changes](https://learn-react-emilylockhart.vercel.app/learn-react/escape-hatches/need-effect)
- [Fetching data](https://learn-react-emilylockhart.vercel.app/learn-react/escape-hatches/need-effect)
- [Should this code move to an event handler?](https://learn-react-emilylockhart.vercel.app/learn-react/escape-hatches/removing)
- [Passing event handlers to custom Hooks](https://learn-react-emilylockhart.vercel.app/learn-react/escape-hatches/reusing)
- [When to use custom Hooks](https://learn-react-emilylockhart.vercel.app/learn-react/escape-hatches/reusing)
