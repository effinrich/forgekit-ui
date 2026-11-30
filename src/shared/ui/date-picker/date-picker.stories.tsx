import { css } from "styled-system/css";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { DatePicker } from "./date-picker";

const meta: Meta = {
  title: "DesignSystem/Form/DatePicker",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj;

export const OpenCalendarAndSelectDay: Story = {
  render: () => (
    <div className={css({ maxW: "xs" })}>
      <DatePicker.Root>
        <DatePicker.Label>Target Cutover Date</DatePicker.Label>
        <DatePicker.Control>
          <DatePicker.Input />
          <DatePicker.Trigger aria-label="Open calendar">
            <Calendar className={css({ h: "4", w: "4" })} aria-hidden="true" />
          </DatePicker.Trigger>
        </DatePicker.Control>
        <DatePicker.Positioner>
          <DatePicker.Content>
            <DatePicker.View view="day">
              <DatePicker.Context>
                {(datePicker) => (
                  <>
                    <DatePicker.ViewControl>
                      <DatePicker.PrevTrigger aria-label="Previous month">
                        <ChevronLeft className={css({ h: "4", w: "4" })} aria-hidden="true" />
                      </DatePicker.PrevTrigger>
                      <DatePicker.ViewTrigger>
                        <DatePicker.RangeText />
                      </DatePicker.ViewTrigger>
                      <DatePicker.NextTrigger aria-label="Next month">
                        <ChevronRight className={css({ h: "4", w: "4" })} aria-hidden="true" />
                      </DatePicker.NextTrigger>
                    </DatePicker.ViewControl>
                    <DatePicker.Table>
                      <DatePicker.TableHead>
                        <DatePicker.TableRow>
                          {datePicker.weekDays.map((weekDay, id) => (
                            <DatePicker.TableHeader key={id}>
                              {weekDay.short}
                            </DatePicker.TableHeader>
                          ))}
                        </DatePicker.TableRow>
                      </DatePicker.TableHead>
                      <DatePicker.TableBody>
                        {datePicker.weeks.map((week, id) => (
                          <DatePicker.TableRow key={id}>
                            {week.map((day, dayIndex) => (
                              <DatePicker.TableCell key={dayIndex} value={day}>
                                <DatePicker.TableCellTrigger>{day.day}</DatePicker.TableCellTrigger>
                              </DatePicker.TableCell>
                            ))}
                          </DatePicker.TableRow>
                        ))}
                      </DatePicker.TableBody>
                    </DatePicker.Table>
                  </>
                )}
              </DatePicker.Context>
            </DatePicker.View>
          </DatePicker.Content>
        </DatePicker.Positioner>
      </DatePicker.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Open calendar" });
    await userEvent.click(trigger);
    const dayFifteen = await canvas.findByRole("button", { name: /15/ });
    await userEvent.click(dayFifteen);
    await expect(canvas.getByRole("textbox")).not.toHaveValue("");
  },
};
