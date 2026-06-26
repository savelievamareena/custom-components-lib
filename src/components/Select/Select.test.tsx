import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Select from "./Select";
import { expect } from "@storybook/test";

describe("Select Component", () => {
    const options = [
        { option: "Option 1", id: 0 },
        { option: "Option 2", id: 1 },
        { option: "Option 3", id: 2 },
    ];

    it("renders correctly", () => {
        render(<Select label='Test Label' options={options} />);
        expect(screen.getByText("Test Label")).toBeInTheDocument();
        const optionsEl = screen.queryByRole("listbox");
        expect(optionsEl).toBeNull();
    });

    it("toggles options visibility on click", () => {
        render(<Select label='Click Test' options={options} />);
        const button = screen.getByRole("button");
        expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
        fireEvent.click(button);
        expect(screen.queryByRole("listbox")).toBeVisible();
        fireEvent.click(button);
        expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    });

    it("selects an option and updates the text field", () => {
        render(<Select label='Select Option' options={options} />);
        const textField = screen.getByRole("textbox");
        fireEvent.click(textField);
        expect(screen.getByRole("listbox")).toBeInTheDocument();
        fireEvent.click(screen.getByText("Option 2"));
        expect(textField).toHaveValue("Option 2");
    });

    it("handles keyboard navigation", () => {
        render(<Select label='Keyboard Test' options={options} />);
        const toggle = screen.getByRole("textbox");
        toggle.focus();
        fireEvent.keyDown(toggle, { key: "ArrowDown" });
        fireEvent.keyDown(toggle, { key: "Enter" });
        expect(toggle).toHaveValue("Option 1");
    });

    it("closes options when clicking outside", () => {
        render(<Select label='Outside Click' options={options} />);
        fireEvent.click(screen.getByRole("textbox"));
        fireEvent.click(document.body);
        expect(screen.queryByText("Option 1")).toBeNull();
    });

    it("displays the label passed as a prop", () => {
        render(<Select label='Test Label' options={[]} />);
        expect(screen.getByText("Test Label")).toBeInTheDocument();
    });

    it("renders all options passed as a prop", () => {
        render(<Select label='Select Test' options={options} />);
        expect(screen.queryByText("Option 1")).toBeNull();
        expect(screen.queryByText("Option 2")).toBeNull();
        fireEvent.click(screen.getByRole("button"));
        expect(screen.queryByText("Option 1")).toBeInTheDocument();
        expect(screen.queryByText("Option 2")).toBeInTheDocument();
    });

    it("updates the display when an option is selected", () => {
        render(<Select label='Select Test' options={options} />);
        fireEvent.click(screen.getByRole("textbox"));
        fireEvent.click(screen.getByText("Option 2"));
        expect(screen.getByRole("textbox")).toHaveValue("Option 2");
    });
});
