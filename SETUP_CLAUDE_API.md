# Setting Up Claude API for Neurolingo

## Prerequisites

You need a Claude API key from Anthropic. If you don't have one yet:

1. Visit [Anthropic's Console](https://console.anthropic.com/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (you won't be able to see it again!)

## Configuration Methods

### Method 1: Environment Variable (Recommended)

**On macOS/Linux:**

```bash
export REACT_APP_CLAUDE_API_KEY="sk-ant-xxxxxxxxxxxxx"
cd /Users/anaalthoff/Desktop/neurolingo/frontend
npm start
```

**Or add to your shell profile** (~/.zshrc or ~/.bash_profile):

```bash
# Add this line to the end of your shell profile
export REACT_APP_CLAUDE_API_KEY="sk-ant-xxxxxxxxxxxxx"

# Then reload:
source ~/.zshrc  # or source ~/.bash_profile
```

### Method 2: .env File (Local Development)

Create a `.env` file in the `frontend/` directory:

```bash
# frontend/.env
REACT_APP_CLAUDE_API_KEY=sk-ant-xxxxxxxxxxxxx
```

Then restart Metro:

```bash
npm start
```

### Method 3: .env.local File

For personal/local development (not committed to git):

```bash
# frontend/.env.local
REACT_APP_CLAUDE_API_KEY=sk-ant-xxxxxxxxxxxxx
```

## Verify Setup

### Check if API Key is Loaded

The app will work without the key, but will show error messages when trying to fetch word definitions.

To test manually:

1. Start the app:
   ```bash
   npm start
   ```

2. Open PDF viewer and tap a word

3. Look for:
   - **Success**: Modal shows definition, pronunciation, examples
   - **Error**: "Claude API key is invalid" or "API key not configured"

## Security Best Practices

⚠️ **Never commit API keys to git!**

1. Add `REACT_APP_CLAUDE_API_KEY` to `.gitignore` in your shell profile
2. Always use environment variables or `.env.local` for personal keys
3. Never share your API key in code or chat
4. Rotate keys if you suspect they've been compromised

### Example .gitignore Entries

```bash
# frontend/.gitignore
.env
.env.local
.env.*.local
```

## Troubleshooting

### "API key not configured" Error

The API key environment variable wasn't set. Try:

```bash
# Check if variable is set
echo $REACT_APP_CLAUDE_API_KEY

# If empty, set it:
export REACT_APP_CLAUDE_API_KEY="your-key-here"

# Then restart metro
npm start
```

### "Invalid API Key" Error

1. Check the key starts with `sk-ant-`
2. Verify you copied the full key (no spaces)
3. Go to console.anthropic.com and verify the key is valid
4. Try creating a new key if the old one might be expired

### Definitions Not Loading

1. **Check internet connection** - Must be able to reach api.anthropic.com
2. **Check API rate limits** - You may have exceeded your plan's limit
3. **Check the console** - Look for specific error messages
4. **Try a different word** - Some words might take longer

## API Usage & Cost

**Important:** Each word definition fetch uses Claude API tokens.

### Pricing (as of Nov 2025)

- Input tokens: $3 per 1M tokens
- Output tokens: $15 per 1M tokens

### Token Estimation per Word

- Average request: ~150 input tokens
- Average response: ~200 output tokens
- Cost per word: ~$0.00075 (less than 1/10th of a cent)

### Ways to Optimize

1. **Implement caching** (planned for Week 5)
   - Save definitions locally
   - Reuse definitions across sessions

2. **Batch requests** (for future improvements)
   - Request multiple definitions at once
   - Reduce API calls

3. **Set usage limits**
   - Monitor usage at console.anthropic.com
   - Set spending alerts

## Testing Without API Key

If you want to test the UI without using the API:

1. In `frontend/src/services/claudeService.ts`, modify the mock response:

```typescript
// Add this at the top of the function for testing:
if (process.env.REACT_APP_MOCK_DEFINITIONS === 'true') {
  return {
    word,
    pronunciation: '/test/',
    partOfSpeech: 'noun',
    definition: 'This is a test definition without using the API.',
    examples: ['Example sentence with the word ' + word],
    synonyms: ['example', 'test'],
  };
}
```

2. Then run with:

```bash
export REACT_APP_MOCK_DEFINITIONS=true
npm start
```

## Next Steps

1. ✅ Set up your API key using one of the methods above
2. 📱 Run the app: `npm start`
3. 🎯 Open a PDF document
4. 👆 Tap a word to see the explanation
5. 💬 Check the modal for the definition from Claude

## Questions?

- Review the `WEEK_3_SUMMARY.md` for technical details
- Check `RUN_APP.md` for general troubleshooting
- Refer to [Anthropic Documentation](https://docs.anthropic.com/) for API details

Happy learning! 🚀
