import {render,screen,cleanup} from "@testing-library/react"
import "@testing-library/jest-dom/vitest"
import App from "./App.jsx"
import {test,expect,afterEach} from "vitest"
import userEvent from "@testing-library/user-event"

afterEach(()=>{
    cleanup();
})

test("Check heading count",()=>{
    render(<App/>)
    expect(screen.getByText("Count: 0")).toBeInTheDocument();
    expect(screen.getByRole("button",{name:"+"})).toBeInTheDocument();
})

test("check count increase or not", async ()=>{
    render(<App/>)
    const user = userEvent.setup();
    const btn = screen.getByRole("button",{name:"+"})
    await user.click(btn);
    await user.click(btn);
    await user.click(btn);
    expect(screen.getByText("Count: 3")).toBeInTheDocument();
})
