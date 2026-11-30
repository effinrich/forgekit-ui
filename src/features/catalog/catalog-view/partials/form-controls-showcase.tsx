import { useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  RotateCcw,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { css } from "styled-system/css";
import {
  AngleSlider,
  Checkbox,
  ColorPicker,
  Combobox,
  DateInput,
  DatePicker,
  Editable,
  Field,
  Fieldset,
  FileUpload,
  Highlight,
  ImageCropper,
  Input,
  Listbox,
  NumberInput,
  PasswordInput,
  PinInput,
  RadioGroup,
  RatingGroup,
  SearchSelect,
  Select,
  SignaturePad,
  Slider,
  Switch,
  TagsInput,
  Textarea,
  ToggleGroup,
  createComboboxCollection,
  createListboxCollection,
  createSelectCollection,
  parseColor,
} from "../../../../shared/ui";

const gridStyles = css({
  display: "grid",
  gridTemplateColumns: {
    base: "1fr",
    md: "repeat(2, minmax(0, 1fr))",
    lg: "repeat(3, minmax(0, 1fr))",
  },
  gap: "4",
});

const tileStyles = css({
  borderRadius: "md",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  bg: "bg.panel",
  p: "4",
});

const tileHeaderStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  mb: "3",
});

const tileTitleStyles = css({
  fontFamily: "display",
  fontSize: "xs",
  fontWeight: "600",
  color: "fg.strong",
});

const tileMetaStyles = css({
  fontFamily: "mono",
  fontSize: "2xs",
  color: "fg.muted",
});

const stackSmStyles = css({ display: "flex", flexDirection: "column", gap: "2.5" });
const stackMdStyles = css({ display: "flex", flexDirection: "column", gap: "3" });
const betweenStyles = css({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});
const stepperGridStyles = css({ display: "grid", gridTemplateRows: "repeat(2, minmax(0, 1fr))" });
const iconXsStyles = css({ h: "3", w: "3" });
const iconSmStyles = css({ h: "3.5", w: "3.5" });
const iconMdStyles = css({ h: "4", w: "4" });
const accentIconMd = css({ h: "4", w: "4", color: "accent.hover" });

const groupedSelectItems = [
  { label: "Obsidian Dark", value: "obsidian", group: "Themes" },
  { label: "High-Contrast Light", value: "light", group: "Themes" },
  { label: "Panda CSS v2", value: "panda-v2", group: "Engine" },
  { label: "Ark UI v5", value: "ark-v5", group: "Engine" },
];

const selectCollection = createSelectCollection({ items: groupedSelectItems });

const searchSelectOptions = [
  { label: "Ark UI v5", value: "ark", description: "Accessible Zag.js state machines" },
  { label: "Panda CSS v2", value: "panda", description: "Zero-runtime static atomic CSS" },
  { label: "Storybook 11", value: "storybook", description: "Component docs & browser runner" },
  { label: "Oxlint", value: "oxlint", description: "Rust linter enforcing zero inline styles" },
];

const autocompleteOptions = [
  { label: "Accordion", value: "accordion" },
  { label: "AlertDialog", value: "alert-dialog" },
  { label: "CommandPalette", value: "command-palette" },
  { label: "DatePicker", value: "date-picker" },
  { label: "SearchSelect", value: "search-select" },
];

const listboxCollection = createListboxCollection({
  items: [
    { label: "Obsidian Dark", value: "obsidian" },
    { label: "Alabaster Light", value: "light" },
    { label: "Zero Inline Styles", value: "no-inline" },
  ],
});

const colorSwatches = ["#10B981", "#047857", "#F59E0B", "#EF4444", "#38BDF8"];

const cropPreviewSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#090C10"/>
          <stop offset="55%" stop-color="#065F46"/>
          <stop offset="100%" stop-color="#10B981"/>
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#g)"/>
      <circle cx="300" cy="180" r="95" fill="none" stroke="#E6EDF3" stroke-width="2" stroke-opacity="0.45"/>
      <rect x="205" y="110" width="190" height="140" rx="8" fill="none" stroke="#34D399" stroke-width="3"/>
    </svg>`,
  );

export function FormControlsShowcase() {
  const [query, setQuery] = useState("");
  const filteredItems = autocompleteOptions.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const comboboxCollection = createComboboxCollection({ items: filteredItems });

  return (
    <div className={gridStyles}>
      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Grouped Select Menu</h3>
          <span className={tileMetaStyles}>Ark Select</span>
        </div>
        <Select.Root collection={selectCollection} defaultValue={["obsidian"]} size="md">
          <Select.Label>Preset Target</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="Choose target" />
              <Select.Indicator>
                <ChevronDown className={iconMdStyles} aria-hidden="true" />
              </Select.Indicator>
            </Select.Trigger>
            <Select.ClearTrigger>Clear</Select.ClearTrigger>
          </Select.Control>
          <Select.Positioner>
            <Select.Content>
              {["Themes", "Engine"].map((group) => (
                <Select.ItemGroup key={group}>
                  <Select.ItemGroupLabel>{group}</Select.ItemGroupLabel>
                  {groupedSelectItems
                    .filter((item) => item.group === group)
                    .map((item) => (
                      <Select.Item key={item.value} item={item}>
                        <Select.ItemText>{item.label}</Select.ItemText>
                        <Select.ItemIndicator>
                          <Check className={iconSmStyles} aria-hidden="true" />
                        </Select.ItemIndicator>
                      </Select.Item>
                    ))}
                </Select.ItemGroup>
              ))}
            </Select.Content>
          </Select.Positioner>
          <Select.HiddenSelect />
        </Select.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>SearchSelect Menu</h3>
          <span className={tileMetaStyles}>Popover + Listbox</span>
        </div>
        <SearchSelect
          label="Stack Primitive"
          options={searchSelectOptions}
          defaultValue="panda"
          searchPlaceholder="Search stack..."
        />
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Autocomplete Combobox</h3>
          <span className={tileMetaStyles}>Ark Combobox</span>
        </div>
        <Combobox.Root
          collection={comboboxCollection}
          onInputValueChange={(details) => setQuery(details.inputValue)}
        >
          <Combobox.Label>Filter Component</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input placeholder="Type component name..." />
            <Combobox.Trigger aria-label="Toggle component options">
              <ChevronDown className={iconMdStyles} aria-hidden="true" />
            </Combobox.Trigger>
          </Combobox.Control>
          <Combobox.Positioner>
            <Combobox.Content>
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <Combobox.Item key={item.value} item={item}>
                    <Combobox.ItemText>
                      <Highlight query={query} text={item.label} ignoreCase />
                    </Combobox.ItemText>
                    <Combobox.ItemIndicator>
                      <Check className={iconSmStyles} aria-hidden="true" />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                ))
              ) : (
                <Combobox.Empty>No matching components</Combobox.Empty>
              )}
            </Combobox.Content>
          </Combobox.Positioner>
        </Combobox.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>TagsInput</h3>
          <span className={tileMetaStyles}>Ark TagsInput</span>
        </div>
        <TagsInput.Root defaultValue={["ark-ui", "panda-v2"]}>
          <TagsInput.Context>
            {(api) => (
              <>
                <TagsInput.Label>Kit Tags</TagsInput.Label>
                <TagsInput.Control>
                  {api.value.map((value, index) => (
                    <TagsInput.Item key={index} index={index} value={value}>
                      <TagsInput.ItemPreview>
                        <TagsInput.ItemText>{value}</TagsInput.ItemText>
                        <TagsInput.ItemDeleteTrigger aria-label={`Remove ${value}`}>
                          <X className={iconXsStyles} aria-hidden="true" />
                        </TagsInput.ItemDeleteTrigger>
                      </TagsInput.ItemPreview>
                      <TagsInput.ItemInput />
                    </TagsInput.Item>
                  ))}
                  <TagsInput.Input placeholder="Add tag..." />
                </TagsInput.Control>
                <TagsInput.HiddenInput />
              </>
            )}
          </TagsInput.Context>
        </TagsInput.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>PasswordInput &amp; Editable</h3>
          <span className={tileMetaStyles}>Ark UI</span>
        </div>
        <div className={stackMdStyles}>
          <PasswordInput.Root>
            <PasswordInput.Label>Registry Token</PasswordInput.Label>
            <PasswordInput.Control>
              <PasswordInput.Input defaultValue="npm_obsidian_v2" />
              <PasswordInput.VisibilityTrigger aria-label="Toggle token visibility">
                <PasswordInput.Indicator
                  fallback={<EyeOff className={iconMdStyles} aria-hidden="true" />}
                >
                  <Eye className={iconMdStyles} aria-hidden="true" />
                </PasswordInput.Indicator>
              </PasswordInput.VisibilityTrigger>
            </PasswordInput.Control>
          </PasswordInput.Root>

          <Editable.Root defaultValue="ForgeKit UI">
            <Editable.Label>Inline Editable Title</Editable.Label>
            <Editable.Area>
              <Editable.Input />
              <Editable.Preview />
            </Editable.Area>
            <Editable.Context>
              {(api) => (
                <Editable.Control>
                  {api.editing ? (
                    <>
                      <Editable.SubmitTrigger>Save</Editable.SubmitTrigger>
                      <Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
                    </>
                  ) : (
                    <Editable.EditTrigger>Edit</Editable.EditTrigger>
                  )}
                </Editable.Control>
              )}
            </Editable.Context>
          </Editable.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>FileUpload</h3>
          <span className={tileMetaStyles}>Ark FileUpload</span>
        </div>
        <FileUpload.Root maxFiles={3}>
          <FileUpload.Label>Token JSON Upload</FileUpload.Label>
          <FileUpload.Dropzone>
            <Upload className={accentIconMd} aria-hidden="true" />
            <span>Drop JSON token presets</span>
            <FileUpload.Trigger>Browse Files</FileUpload.Trigger>
          </FileUpload.Dropzone>
          <FileUpload.ItemGroup>
            <FileUpload.Context>
              {({ acceptedFiles }) =>
                acceptedFiles.map((file) => (
                  <FileUpload.Item key={file.name} file={file}>
                    <div>
                      <FileUpload.ItemName />
                      <FileUpload.ItemSizeText />
                    </div>
                    <FileUpload.ItemDeleteTrigger aria-label={`Remove ${file.name}`}>
                      <Trash2 className={iconSmStyles} aria-hidden="true" />
                    </FileUpload.ItemDeleteTrigger>
                  </FileUpload.Item>
                ))
              }
            </FileUpload.Context>
          </FileUpload.ItemGroup>
          <FileUpload.HiddenInput />
        </FileUpload.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Fieldset &amp; Field</h3>
          <span className={tileMetaStyles}>Ark UI</span>
        </div>
        <Fieldset.Root>
          <Fieldset.Legend>Preset Namespace</Fieldset.Legend>
          <Field.Root>
            <Field.Label>Package Name</Field.Label>
            <Field.Input defaultValue="@obsidian/panda-preset" />
            <Field.HelperText>Exported via definePreset() with semantic tokens.</Field.HelperText>
          </Field.Root>
        </Fieldset.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Input, Textarea &amp; ToggleGroup</h3>
          <span className={tileMetaStyles}>cva + Ark</span>
        </div>
        <div className={stackSmStyles}>
          <Input placeholder="Component package name..." aria-label="Component package name" />
          <Textarea
            rows={2}
            placeholder="Document semantic token intent..."
            aria-label="Token notes"
          />
          <ToggleGroup.Root defaultValue={["left"]}>
            <ToggleGroup.Item value="left" aria-label="Align left">
              <AlignLeft className={iconSmStyles} aria-hidden="true" />
            </ToggleGroup.Item>
            <ToggleGroup.Item value="center" aria-label="Align center">
              <AlignCenter className={iconSmStyles} aria-hidden="true" />
            </ToggleGroup.Item>
            <ToggleGroup.Item value="right" aria-label="Align right">
              <AlignRight className={iconSmStyles} aria-hidden="true" />
            </ToggleGroup.Item>
          </ToggleGroup.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Checkbox, Switch &amp; RadioGroup</h3>
          <span className={tileMetaStyles}>Ark UI</span>
        </div>
        <div className={stackMdStyles}>
          <Checkbox.Root defaultChecked>
            <Checkbox.Control>
              <Checkbox.Indicator>
                <Check className={iconXsStyles} aria-hidden="true" />
              </Checkbox.Indicator>
            </Checkbox.Control>
            <Checkbox.Label>Enforce zero inline style props</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>

          <Switch.Root defaultChecked>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Label>Static CSS layer extraction</Switch.Label>
            <Switch.HiddenInput />
          </Switch.Root>

          <RadioGroup.Root defaultValue="sva">
            <RadioGroup.Label>Recipe Strategy</RadioGroup.Label>
            {[
              { value: "cva", label: "Atomic cva primitive" },
              { value: "sva", label: "Multi-slot sva compound" },
            ].map((option) => (
              <RadioGroup.Item key={option.value} value={option.value}>
                <RadioGroup.ItemControl />
                <RadioGroup.ItemText>{option.label}</RadioGroup.ItemText>
                <RadioGroup.ItemHiddenInput />
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Slider &amp; NumberInput</h3>
          <span className={tileMetaStyles}>Ark UI</span>
        </div>
        <div className={stackMdStyles}>
          <Slider.Root defaultValue={[75]} min={0} max={100}>
            <div className={betweenStyles}>
              <Slider.Label>Contrast Target</Slider.Label>
              <Slider.ValueText />
            </div>
            <Slider.Control>
              <Slider.Track>
                <Slider.Range />
              </Slider.Track>
              <Slider.Thumb index={0}>
                <Slider.HiddenInput />
              </Slider.Thumb>
            </Slider.Control>
          </Slider.Root>

          <NumberInput.Root defaultValue="84" min={1} max={120}>
            <NumberInput.Label>Component Count</NumberInput.Label>
            <NumberInput.Control>
              <NumberInput.Input />
              <div className={stepperGridStyles}>
                <NumberInput.IncrementTrigger aria-label="Increment count">
                  <ChevronUp className={iconXsStyles} aria-hidden="true" />
                </NumberInput.IncrementTrigger>
                <NumberInput.DecrementTrigger aria-label="Decrement count">
                  <ChevronDown className={iconXsStyles} aria-hidden="true" />
                </NumberInput.DecrementTrigger>
              </div>
            </NumberInput.Control>
          </NumberInput.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>PinInput</h3>
          <span className={tileMetaStyles}>Ark PinInput</span>
        </div>
        <PinInput.Root count={4}>
          <PinInput.Label>Release Verification PIN</PinInput.Label>
          <PinInput.Control>
            {[0, 1, 2, 3].map((index) => (
              <PinInput.Input key={index} index={index} />
            ))}
          </PinInput.Control>
          <PinInput.HiddenInput />
        </PinInput.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>DatePicker</h3>
          <span className={tileMetaStyles}>Ark DatePicker</span>
        </div>
        <DatePicker.Root>
          <DatePicker.Label>Target Release Date</DatePicker.Label>
          <DatePicker.Control>
            <DatePicker.Input placeholder="YYYY-MM-DD" />
            <DatePicker.Trigger aria-label="Toggle calendar">
              <Calendar className={iconMdStyles} aria-hidden="true" />
            </DatePicker.Trigger>
          </DatePicker.Control>
          <DatePicker.Positioner>
            <DatePicker.Content>
              <DatePicker.View view="day">
                <DatePicker.Context>
                  {(api) => (
                    <>
                      <DatePicker.ViewControl>
                        <DatePicker.PrevTrigger aria-label="Previous month">
                          <ChevronLeft className={iconMdStyles} aria-hidden="true" />
                        </DatePicker.PrevTrigger>
                        <DatePicker.ViewTrigger>
                          <DatePicker.RangeText />
                        </DatePicker.ViewTrigger>
                        <DatePicker.NextTrigger aria-label="Next month">
                          <ChevronRight className={iconMdStyles} aria-hidden="true" />
                        </DatePicker.NextTrigger>
                      </DatePicker.ViewControl>
                      <DatePicker.Table>
                        <DatePicker.TableHead>
                          <DatePicker.TableRow>
                            {api.weekDays.map((day, idx) => (
                              <DatePicker.TableHeader key={idx}>
                                {day.narrow}
                              </DatePicker.TableHeader>
                            ))}
                          </DatePicker.TableRow>
                        </DatePicker.TableHead>
                        <DatePicker.TableBody>
                          {api.weeks.map((week, rowIdx) => (
                            <DatePicker.TableRow key={rowIdx}>
                              {week.map((day, cellIdx) => (
                                <DatePicker.TableCell key={cellIdx} value={day}>
                                  <DatePicker.TableCellTrigger>
                                    {day.day}
                                  </DatePicker.TableCellTrigger>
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
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>Listbox</h3>
          <span className={tileMetaStyles}>Ark Listbox</span>
        </div>
        <Listbox.Root
          collection={listboxCollection}
          selectionMode="multiple"
          defaultValue={["obsidian"]}
        >
          <Listbox.Label>Active Preset Flags</Listbox.Label>
          <Listbox.Content>
            {listboxCollection.items.map((item) => (
              <Listbox.Item key={item.value} item={item}>
                <Listbox.ItemText>{item.label}</Listbox.ItemText>
                <Listbox.ItemIndicator>
                  <Check className={iconSmStyles} aria-hidden="true" />
                </Listbox.ItemIndicator>
              </Listbox.Item>
            ))}
          </Listbox.Content>
        </Listbox.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>ColorPicker &amp; RatingGroup</h3>
          <span className={tileMetaStyles}>Ark UI v5</span>
        </div>
        <div className={stackMdStyles}>
          <ColorPicker.Root defaultValue={parseColor("#10B981")}>
            <ColorPicker.Label>Accent Token Swatch</ColorPicker.Label>
            <ColorPicker.Control>
              <ColorPicker.Trigger aria-label="Open accent color picker">
                <ColorPicker.ValueSwatch />
                <ColorPicker.ValueText />
              </ColorPicker.Trigger>
              <ColorPicker.ChannelInput channel="hex" aria-label="Accent hex value" />
            </ColorPicker.Control>
            <ColorPicker.Positioner>
              <ColorPicker.Content>
                <ColorPicker.Area>
                  <ColorPicker.AreaBackground />
                  <ColorPicker.AreaThumb />
                </ColorPicker.Area>
                <ColorPicker.ChannelSlider channel="hue">
                  <ColorPicker.ChannelSliderTrack />
                  <ColorPicker.ChannelSliderThumb />
                </ColorPicker.ChannelSlider>
                <ColorPicker.SwatchGroup>
                  {colorSwatches.map((hex) => (
                    <ColorPicker.SwatchTrigger key={hex} value={hex} aria-label={`Choose ${hex}`}>
                      <ColorPicker.Swatch value={hex} />
                    </ColorPicker.SwatchTrigger>
                  ))}
                </ColorPicker.SwatchGroup>
              </ColorPicker.Content>
            </ColorPicker.Positioner>
            <ColorPicker.HiddenInput />
          </ColorPicker.Root>

          <RatingGroup.Root count={5} defaultValue={4}>
            <RatingGroup.Label>Recipe DX Score</RatingGroup.Label>
            <RatingGroup.Control>
              <RatingGroup.Context>
                {({ items }) =>
                  items.map((item) => (
                    <RatingGroup.Item key={item} index={item}>
                      <RatingGroup.ItemContext>
                        {({ highlighted }) => (
                          <Star
                            className={css({
                              h: "4",
                              w: "4",
                              fill: highlighted ? "currentColor" : "none",
                            })}
                            aria-hidden="true"
                          />
                        )}
                      </RatingGroup.ItemContext>
                    </RatingGroup.Item>
                  ))
                }
              </RatingGroup.Context>
            </RatingGroup.Control>
            <RatingGroup.HiddenInput />
          </RatingGroup.Root>
        </div>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>AngleSlider</h3>
          <span className={tileMetaStyles}>Ark AngleSlider</span>
        </div>
        <AngleSlider.Root defaultValue={45} step={15}>
          <AngleSlider.Label>Gradient Angle</AngleSlider.Label>
          <AngleSlider.Control>
            <AngleSlider.Thumb />
            <AngleSlider.MarkerGroup>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((value) => (
                <AngleSlider.Marker key={value} value={value} />
              ))}
            </AngleSlider.MarkerGroup>
          </AngleSlider.Control>
          <AngleSlider.ValueText />
          <AngleSlider.HiddenInput />
        </AngleSlider.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>DateInput</h3>
          <span className={tileMetaStyles}>Ark DateInput</span>
        </div>
        <DateInput.Root>
          <DateInput.Label>Release Target</DateInput.Label>
          <DateInput.Control>
            <DateInput.SegmentGroup>
              <DateInput.Context>
                {(api) =>
                  api
                    .getSegments()
                    .map((segment, index) => <DateInput.Segment key={index} segment={segment} />)
                }
              </DateInput.Context>
            </DateInput.SegmentGroup>
          </DateInput.Control>
          <DateInput.HiddenInput />
        </DateInput.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>SignaturePad</h3>
          <span className={tileMetaStyles}>Ark SignaturePad</span>
        </div>
        <SignaturePad.Root>
          <SignaturePad.Label>Release Sign-off</SignaturePad.Label>
          <SignaturePad.Control>
            <SignaturePad.Segment />
            <SignaturePad.Guide />
            <SignaturePad.ClearTrigger aria-label="Clear signature">
              <RotateCcw className={iconXsStyles} aria-hidden="true" />
              <span>Clear</span>
            </SignaturePad.ClearTrigger>
          </SignaturePad.Control>
        </SignaturePad.Root>
      </section>

      <section className={tileStyles}>
        <div className={tileHeaderStyles}>
          <h3 className={tileTitleStyles}>ImageCropper</h3>
          <span className={tileMetaStyles}>Ark ImageCropper</span>
        </div>
        <ImageCropper.Root>
          <ImageCropper.Viewport>
            <ImageCropper.Image src={cropPreviewSvg} alt="Obsidian token preview artwork" />
            <ImageCropper.Selection>
              <ImageCropper.Grid axis="horizontal" />
              <ImageCropper.Grid axis="vertical" />
              {ImageCropper.handles.map((position) => (
                <ImageCropper.Handle key={position} position={position} />
              ))}
            </ImageCropper.Selection>
          </ImageCropper.Viewport>
        </ImageCropper.Root>
      </section>
    </div>
  );
}
