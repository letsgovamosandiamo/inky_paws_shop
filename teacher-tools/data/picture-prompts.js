/*
  Built-in Picture Prompt manifest.
  Put sequentially numbered Screenshot_N.jpg files in ../picture-prompts/images/.
  Increase PICTURE_PROMPT_SCREENSHOT_COUNT when another image is added.
  Add its number to PICTURE_PROMPT_FEELINGS_QUESTIONS when it should show the
  optional feelings discussion question.
*/
const PICTURE_PROMPT_SCREENSHOT_COUNT = 4;
const PICTURE_PROMPT_FEELINGS_QUESTIONS = new Set([]);

globalThis.INKY_PAWS_PICTURE_PROMPTS = Array.from(
  { length: PICTURE_PROMPT_SCREENSHOT_COUNT },
  (_, index) => {
    const number = index + 1;
    return {
      file: `Screenshot_${number}.jpg`,
      feelingsQuestion: PICTURE_PROMPT_FEELINGS_QUESTIONS.has(number)
    };
  }
);

globalThis.INKY_PAWS_CHRISTMAS_CARDS = [
  "card_01_page_03_left.png",
  "card_02_page_03_right.png",
  "card_03_page_04_left.png",
  "card_04_page_04_right.png",
  "card_05_page_05_left.png",
  "card_06_page_05_right.png",
  "card_07_page_06_left.png",
  "card_08_page_06_right.png",
  "card_09_page_07_left.png",
  "card_10_page_07_right.png",
  "card_11_page_08_left.png",
  "card_12_page_08_right.png",
  "card_13_page_09_left.png",
  "card_14_page_09_right.png",
  "card_15_page_10_left.png",
  "card_16_page_10_right.png",
  "card_17_page_11_left.png",
  "card_18_page_11_right.png",
  "card_19_page_12_left.png",
  "card_20_page_12_right.png",
  "card_21_page_13_left.png",
  "card_22_page_13_right.png",
  "card_23_page_15_left.png",
  "card_24_page_15_right.png",
  "card_25_page_16_left.png",
  "card_26_page_16_right.png",
  "card_27_page_17_left.png",
  "card_28_page_17_right.png",
  "card_29_page_18_left.png",
  "card_30_page_18_right.png",
  "card_31_page_19_left.png",
  "card_32_page_19_right.png",
  "card_33_page_20_left.png",
  "card_34_page_20_right.png",
  "card_35_page_21_left.png",
  "card_36_page_21_right.png",
  "card_37_page_22_left.png",
  "card_38_page_22_right.png",
  "card_39_page_23_left.png",
  "card_40_page_23_right.png",
  "card_41_page_24_left.png",
  "card_42_page_24_right.png",
  "card_43_page_25_left.png",
  "card_44_page_25_right.png",
  "card_45_page_26_left.png",
  "card_46_page_26_right.png",
  "card_47_page_27_left.png",
  "card_48_page_27_right.png",
  "card_49_page_28_left.png",
  "card_50_page_28_right.png",
  "card_51_page_29_left.png",
  "card_52_page_29_right.png",
  "card_53_page_30_left.png",
  "card_54_page_30_right.png",
  "card_55_page_31_left.png",
  "card_56_page_31_right.png",
  "card_57_page_32_left.png",
  "card_58_page_32_right.png",
  "card_59_page_33_left.png",
  "card_60_page_33_right.png",
  "card_61_page_34_left.png",
  "card_62_page_34_right.png",
  "card_63_page_35_left.png",
  "card_64_page_35_right.png",
  "card_65_page_36_left.png",
  "card_66_page_36_right.png",
  "card_67_page_37_left.png",
  "card_68_page_37_right.png",
  "card_69_page_38_left.png",
  "card_70_page_38_right.png",
  "card_71_page_39_left.png",
  "card_72_page_39_right.png",
].map((file) => `picture-prompts/images/christmas-speaking-cards/${file}`);
