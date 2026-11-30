import { useState, type ReactNode } from "react";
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
} from "../../ui";

const boxSm = css({ w: "full", maxW: "sm" });
const boxMd = css({ w: "full", maxW: "md" });
const betweenRow = css({ display: "flex", alignItems: "center", justifyContent: "space-between" });
const stepperGrid = css({ display: "grid", gridTemplateRows: "repeat(2, minmax(0, 1fr))" });
const iconXs = css({ h: "3", w: "3" });
const iconSm = css({ h: "3.5", w: "3.5" });
const iconMd = css({ h: "4", w: "4" });
const accentMd = css({ h: "4", w: "4", color: "accent.hover" });

const selectItems = [
  { label: "Obsidian Dark", value: "obsidian", group: "Themes" },
  { label: "Alabaster Light", value: "light", group: "Themes" },
  { label: "Panda CSS v2", value: "panda", group: "Engine" },
  { label: "Ark UI v5", value: "ark", group: "Engine" },
];
const selectCollection = createSelectCollection({ items: selectItems });

const searchOptions = [
  { label: "Ark UI v5", value: "ark", description: "Accessible Zag.js state machines" },
  { label: "Panda CSS v2", value: "panda", description: "Zero-runtime static atomic CSS" },
  { label: "ForgeKit MCP", value: "mcp", description: "Local stdio server for 84 recipes" },
];

const comboItems = [
  { label: "Accordion", value: "accordion" },
  { label: "CommandPalette", value: "command-palette" },
  { label: "DatePicker", value: "date-picker" },
  { label: "SearchSelect", value: "search-select" },
  { label: "SignaturePad", value: "signature-pad" },
];

const listboxCollection = createListboxCollection({
  items: [
    { label: "Obsidian Dark", value: "obsidian" },
    { label: "Alabaster Light", value: "light" },
    { label: "Zero Inline Styles", value: "no-inline" },
  ],
});

const swatches = ["#10B981", "#2563EB", "#D97706", "#E11D48", "#7C3AED"];

const cropSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360">
      <defs>
        <linearGradient id="fg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#090C10"/>
          <stop offset="55%" stop-color="#065F46"/>
          <stop offset="100%" stop-color="#10B981"/>
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill="url(#fg)"/>
      <circle cx="300" cy="180" r="90" fill="none" stroke="#E6EDF3" stroke-width="2" stroke-opacity="0.45"/>
      <rect x="200" y="105" width="200" height="150" rx="8" fill="none" stroke="#34D399" stroke-width="3"/>
    </svg>`,
  );

function ComboboxPreview() {
  const [query, setQuery] = useState("");
  const filtered = comboItems.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const collection = createComboboxCollection({ items: filtered });
  return (
    <div className={boxSm}>
      <Combobox.Root
        collection={collection}
        onInputValueChange={(details) => setQuery(details.inputValue)}
      >
        <Combobox.Label>Jump to Component</Combobox.Label>
        <Combobox.Control>
          <Combobox.Input placeholder="Type component name..." />
          <Combobox.Trigger aria-label="Toggle component options">
            <ChevronDown className={iconMd} aria-hidden="true" />
          </Combobox.Trigger>
        </Combobox.Control>
        <Combobox.Positioner>
          <Combobox.Content>
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <Combobox.Item key={item.value} item={item}>
                  <Combobox.ItemText>
                    <Highlight query={query} text={item.label} ignoreCase />
                  </Combobox.ItemText>
                  <Combobox.ItemIndicator>
                    <Check className={iconSm} aria-hidden="true" />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              ))
            ) : (
              <Combobox.Empty>No matching components</Combobox.Empty>
            )}
          </Combobox.Content>
        </Combobox.Positioner>
      </Combobox.Root>
    </div>
  );
}

export const FORMS_PREVIEWS: Record<string, () => ReactNode> = {
  input: () => (
    <div className={boxSm}>
      <Input placeholder="@forgekit/panda-preset" aria-label="Package name" />
    </div>
  ),
  textarea: () => (
    <div className={boxSm}>
      <Textarea rows={3} placeholder="Document semantic token intent..." aria-label="Token notes" />
    </div>
  ),
  field: () => (
    <div className={boxSm}>
      <Field.Root>
        <Field.Label>Preset Namespace</Field.Label>
        <Field.Input defaultValue="forgekit-ui" />
        <Field.HelperText>Exported via definePreset() with dark/light semantics.</Field.HelperText>
      </Field.Root>
    </div>
  ),
  fieldset: () => (
    <div className={boxSm}>
      <Fieldset.Root>
        <Fieldset.Legend>ForgeKit Registry Config</Fieldset.Legend>
        <Field.Root>
          <Field.Label>Output Directory</Field.Label>
          <Field.Input defaultValue="src/shared/ui" />
        </Field.Root>
      </Fieldset.Root>
    </div>
  ),
  checkbox: () => (
    <Checkbox.Root defaultChecked>
      <Checkbox.Control>
        <Checkbox.Indicator>
          <Check className={iconXs} aria-hidden="true" />
        </Checkbox.Indicator>
      </Checkbox.Control>
      <Checkbox.Label>Enforce zero inline styles via Oxlint</Checkbox.Label>
      <Checkbox.HiddenInput />
    </Checkbox.Root>
  ),
  switch: () => (
    <Switch.Root defaultChecked>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>Static CSS layer extraction</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
  ),
  "radio-group": () => (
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
  ),
  select: () => (
    <div className={boxSm}>
      <Select.Root collection={selectCollection} defaultValue={["obsidian"]} size="md">
        <Select.Label>Preset Target</Select.Label>
        <Select.Control>
          <Select.Trigger>
            <Select.ValueText placeholder="Choose target" />
            <Select.Indicator>
              <ChevronDown className={iconMd} aria-hidden="true" />
            </Select.Indicator>
          </Select.Trigger>
          <Select.ClearTrigger>Clear</Select.ClearTrigger>
        </Select.Control>
        <Select.Positioner>
          <Select.Content>
            {["Themes", "Engine"].map((group) => (
              <Select.ItemGroup key={group}>
                <Select.ItemGroupLabel>{group}</Select.ItemGroupLabel>
                {selectItems
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <Select.Item key={item.value} item={item}>
                      <Select.ItemText>{item.label}</Select.ItemText>
                      <Select.ItemIndicator>
                        <Check className={iconSm} aria-hidden="true" />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
              </Select.ItemGroup>
            ))}
          </Select.Content>
        </Select.Positioner>
        <Select.HiddenSelect />
      </Select.Root>
    </div>
  ),
  "search-select": () => (
    <div className={boxSm}>
      <SearchSelect
        label="Stack Primitive"
        options={searchOptions}
        defaultValue="panda"
        searchPlaceholder="Search stack..."
      />
    </div>
  ),
  combobox: () => <ComboboxPreview />,
  slider: () => (
    <div className={boxSm}>
      <Slider.Root defaultValue={[75]} min={0} max={100}>
        <div className={betweenRow}>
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
    </div>
  ),
  "number-input": () => (
    <div className={boxSm}>
      <NumberInput.Root defaultValue="84" min={1} max={200}>
        <NumberInput.Label>Component Count</NumberInput.Label>
        <NumberInput.Control>
          <NumberInput.Input />
          <div className={stepperGrid}>
            <NumberInput.IncrementTrigger aria-label="Increment count">
              <ChevronUp className={iconXs} aria-hidden="true" />
            </NumberInput.IncrementTrigger>
            <NumberInput.DecrementTrigger aria-label="Decrement count">
              <ChevronDown className={iconXs} aria-hidden="true" />
            </NumberInput.DecrementTrigger>
          </div>
        </NumberInput.Control>
      </NumberInput.Root>
    </div>
  ),
  "pin-input": () => (
    <PinInput.Root count={4}>
      <PinInput.Label>Release Verification PIN</PinInput.Label>
      <PinInput.Control>
        {[0, 1, 2, 3].map((index) => (
          <PinInput.Input key={index} index={index} />
        ))}
      </PinInput.Control>
      <PinInput.HiddenInput />
    </PinInput.Root>
  ),
  "date-picker": () => (
    <div className={boxSm}>
      <DatePicker.Root>
        <DatePicker.Label>Target Release Date</DatePicker.Label>
        <DatePicker.Control>
          <DatePicker.Input placeholder="YYYY-MM-DD" />
          <DatePicker.Trigger aria-label="Toggle calendar">
            <Calendar className={iconMd} aria-hidden="true" />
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
                        <ChevronLeft className={iconMd} aria-hidden="true" />
                      </DatePicker.PrevTrigger>
                      <DatePicker.ViewTrigger>
                        <DatePicker.RangeText />
                      </DatePicker.ViewTrigger>
                      <DatePicker.NextTrigger aria-label="Next month">
                        <ChevronRight className={iconMd} aria-hidden="true" />
                      </DatePicker.NextTrigger>
                    </DatePicker.ViewControl>
                    <DatePicker.Table>
                      <DatePicker.TableHead>
                        <DatePicker.TableRow>
                          {api.weekDays.map((day, idx) => (
                            <DatePicker.TableHeader key={idx}>{day.narrow}</DatePicker.TableHeader>
                          ))}
                        </DatePicker.TableRow>
                      </DatePicker.TableHead>
                      <DatePicker.TableBody>
                        {api.weeks.map((week, rowIdx) => (
                          <DatePicker.TableRow key={rowIdx}>
                            {week.map((day, cellIdx) => (
                              <DatePicker.TableCell key={cellIdx} value={day}>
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
  "tags-input": () => (
    <div className={boxSm}>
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
                        <X className={iconXs} aria-hidden="true" />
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
    </div>
  ),
  "password-input": () => (
    <div className={boxSm}>
      <PasswordInput.Root>
        <PasswordInput.Label>Registry Token</PasswordInput.Label>
        <PasswordInput.Control>
          <PasswordInput.Input defaultValue="fk_live_panda_v2" />
          <PasswordInput.VisibilityTrigger aria-label="Toggle token visibility">
            <PasswordInput.Indicator fallback={<EyeOff className={iconMd} aria-hidden="true" />}>
              <Eye className={iconMd} aria-hidden="true" />
            </PasswordInput.Indicator>
          </PasswordInput.VisibilityTrigger>
        </PasswordInput.Control>
      </PasswordInput.Root>
    </div>
  ),
  "file-upload": () => (
    <div className={boxMd}>
      <FileUpload.Root maxFiles={3}>
        <FileUpload.Label>Token Preset Upload</FileUpload.Label>
        <FileUpload.Dropzone>
          <Upload className={accentMd} aria-hidden="true" />
          <span>Drop DTCG JSON token files</span>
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
                    <Trash2 className={iconSm} aria-hidden="true" />
                  </FileUpload.ItemDeleteTrigger>
                </FileUpload.Item>
              ))
            }
          </FileUpload.Context>
        </FileUpload.ItemGroup>
        <FileUpload.HiddenInput />
      </FileUpload.Root>
    </div>
  ),
  "toggle-group": () => (
    <ToggleGroup.Root defaultValue={["left"]}>
      <ToggleGroup.Item value="left" aria-label="Align left">
        <AlignLeft className={iconSm} aria-hidden="true" />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="center" aria-label="Align center">
        <AlignCenter className={iconSm} aria-hidden="true" />
      </ToggleGroup.Item>
      <ToggleGroup.Item value="right" aria-label="Align right">
        <AlignRight className={iconSm} aria-hidden="true" />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  ),
  editable: () => (
    <div className={boxSm}>
      <Editable.Root defaultValue="ForgeKit UI">
        <Editable.Label>Design System Name</Editable.Label>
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
  ),
  listbox: () => (
    <div className={boxSm}>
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
                <Check className={iconSm} aria-hidden="true" />
              </Listbox.ItemIndicator>
            </Listbox.Item>
          ))}
        </Listbox.Content>
      </Listbox.Root>
    </div>
  ),
  "color-picker": () => (
    <div className={boxSm}>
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
              {swatches.map((hex) => (
                <ColorPicker.SwatchTrigger key={hex} value={hex} aria-label={`Choose ${hex}`}>
                  <ColorPicker.Swatch value={hex} />
                </ColorPicker.SwatchTrigger>
              ))}
            </ColorPicker.SwatchGroup>
          </ColorPicker.Content>
        </ColorPicker.Positioner>
        <ColorPicker.HiddenInput />
      </ColorPicker.Root>
    </div>
  ),
  "rating-group": () => (
    <RatingGroup.Root count={5} defaultValue={4}>
      <RatingGroup.Label>Recipe DX Rating</RatingGroup.Label>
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
  ),
  "angle-slider": () => (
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
  ),
  "date-input": () => (
    <div className={boxSm}>
      <DateInput.Root locale="en-US">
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
    </div>
  ),
  "signature-pad": () => (
    <div className={boxMd}>
      <SignaturePad.Root>
        <SignaturePad.Label>Release Sign-off</SignaturePad.Label>
        <SignaturePad.Control>
          <SignaturePad.Segment />
          <SignaturePad.Guide />
          <SignaturePad.ClearTrigger aria-label="Clear signature">
            <RotateCcw className={iconXs} aria-hidden="true" />
            <span>Clear</span>
          </SignaturePad.ClearTrigger>
        </SignaturePad.Control>
      </SignaturePad.Root>
    </div>
  ),
  "image-cropper": () => (
    <div className={boxMd}>
      <ImageCropper.Root>
        <ImageCropper.Viewport>
          <ImageCropper.Image src={cropSvg} alt="ForgeKit gradient preview" />
          <ImageCropper.Selection>
            <ImageCropper.Grid axis="horizontal" />
            <ImageCropper.Grid axis="vertical" />
            {ImageCropper.handles.map((position) => (
              <ImageCropper.Handle key={position} position={position} />
            ))}
          </ImageCropper.Selection>
        </ImageCropper.Viewport>
      </ImageCropper.Root>
    </div>
  ),
};
