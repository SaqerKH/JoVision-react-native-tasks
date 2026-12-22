import { createSlice } from '@reduxjs/toolkit';

const savedTextSlice = createSlice({
  name: 'savedText',
  initialState: { value: '' },
  reducers: {
    saveText: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { saveText } = savedTextSlice.actions;
export default savedTextSlice.reducer;