#!/bin/bash

# Progress checker for description fetching

LOGFILE="/tmp/fetch-descriptions.log"

if [ ! -f "$LOGFILE" ]; then
    echo "❌ No fetch-descriptions.log found. The script may not be running."
    exit 1
fi

# Check if process is running
if ps aux | grep -q "[f]etchDescriptions.js"; then
    echo "✅ Description fetching is running..."
    echo ""
else
    echo "⚠️  Description fetching process not found."
    echo ""
fi

# Count progress
TOTAL=$(node -e "console.log(JSON.parse(require('fs').readFileSync('src/data/resources.json','utf8')).length)" 2>/dev/null || echo "0")
PROCESSED=$(grep -c "^\[" "$LOGFILE" 2>/dev/null || echo "0")
SUCCESSFUL=$(grep -c "Found:" "$LOGFILE" 2>/dev/null || echo "0")
FAILED=$(grep -c "No description found" "$LOGFILE" 2>/dev/null || echo "0")

# Calculate percentage
if [ "$PROCESSED" -gt 0 ]; then
    PERCENT=$((PROCESSED * 100 / TOTAL))
else
    PERCENT=0
fi

echo "📊 Progress: $PROCESSED / $TOTAL resources ($PERCENT%)"
echo "✅ Successful: $SUCCESSFUL"
echo "⚠️  Failed: $FAILED"
echo ""

# Estimate time remaining
if [ "$PROCESSED" -gt 0 ]; then
    REMAINING=$((TOTAL - PROCESSED))
    SECONDS_REMAINING=$((REMAINING * 2))  # ~2 seconds per resource
    MINUTES_REMAINING=$((SECONDS_REMAINING / 60))
    echo "⏱️  Estimated time remaining: ~$MINUTES_REMAINING minutes"
    echo ""
fi

# Show last 5 processed
echo "📋 Last 5 processed:"
tail -20 "$LOGFILE" | grep -A1 "^\[" | tail -10

echo ""
echo "💡 Tip: Run 'bash check-progress.sh' again to see updated progress"
echo "💡 To follow live: tail -f /tmp/fetch-descriptions.log"
