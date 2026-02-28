"use client";
import HandP from "@/components/ui/HandP";
import Input from "../../Inputs/Input";
import Select from "../../Inputs/Select";
import RadioGroup from "../../Inputs/RadioGroup";
import { ModalType } from "@/types/modal";
import { useScheduleEventStore } from "@/stores/scheduleEvent";
import { scheduleEvent, ScheduleEventPayload } from "@/services/events";
import { useState } from "react";

interface ScheduleEventProps {
  setActiveModal?: React.Dispatch<React.SetStateAction<ModalType | null>>;
}

export default function ScheduleEvent({ setActiveModal }: ScheduleEventProps) {
  const { draft, setDraft, clearDraft } = useScheduleEventStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = async () => {
    setLoading(true);
    setError(null);

    // transform draft to backend shape
    const payload: ScheduleEventPayload = {
      eventTitle: draft.eventTitle,
      eventType: draft.eventType,
      date: draft.date,
      time: draft.time,
      attendees: draft.attendees
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s),
      repeat: draft.repeat,
      venueType: draft.venueType,
      physicalVenue: draft.physicalVenue,
      virtualLink: draft.venueType === "Virtual" ? draft.virtualLink : "",
      status: "published",
    };

    try {
      console.log("Submitting:", payload);
      const response = await scheduleEvent(payload);
      console.log("Schedule event response:", response);
      clearDraft();
      setActiveModal?.(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error("Schedule event error:", msg);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-modalBg rounded-2xl p-8 shadow-sm">
        <div className="pt-6">
          <HandP h="Schedule Event" p="Enroll new or transfer students" />
        </div>

        <div className="pt-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-6">
            <Input
              label="Event Title"
              placeholder="Alao"
              type="text"
              value={draft.eventTitle}
              onChange={(e) => setDraft({ eventTitle: e.target.value })}
            />
            <Select
              name="Event Type"
              value={draft.eventType}
              onChange={(e) => setDraft({ eventType: e.target.value })}
            />

            <Input
              label="Date"
              placeholder="08-12-2025"
              type="date"
              value={draft.date}
              onChange={(e) => setDraft({ date: e.target.value })}
            />
            <Input
              label="Time"
              placeholder="08:00 AM"
              type="time"
              value={draft.time}
              onChange={(e) => setDraft({ time: e.target.value })}
            />

            <Input
              label="Attendees"
              placeholder="Parents, Teachers"
              type="text"
              value={draft.attendees}
              onChange={(e) => setDraft({ attendees: e.target.value })}
            />
            <Select
              name="Repeat Event"
              value={draft.repeat}
              onChange={(e) =>
                setDraft({
                  repeat: e.target.value as
                    | "None"
                    | "Daily"
                    | "Weekly"
                    | "Monthly",
                })
              }
            />

            <RadioGroup
              name="Event Venue"
              label="Event Venue"
              value={draft.venueType}
              onChange={(value) =>
                setDraft({ venueType: value as "Physical" | "Virtual" })
              }
              options={[
                { label: "Physical", value: "Physical" },
                { label: "Virtual", value: "Virtual" },
              ]}
            />

            {draft.venueType === "Physical" && (
              <Input
                label="Event Location"
                placeholder="Enter physical address"
                type="text"
                value={draft.physicalVenue}
                onChange={(e) => setDraft({ physicalVenue: e.target.value })}
              />
            )}

            {draft.venueType === "Virtual" && (
              <Input
                label="Virtual Link"
                placeholder="https://meeting-link.com"
                type="text"
                value={draft.virtualLink}
                onChange={(e) => setDraft({ virtualLink: e.target.value })}
              />
            )}
          </div>

          {error && <p className="text-red-500 mb-2">{error}</p>}
          <div className="flex justify-end gap-3 align-middle">
            <button
              className="bg-bgGray rounded-[30px] px-4 py-2 shadow"
              onClick={() => setActiveModal?.(null)}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              className="bg-black text-white cursor-pointer rounded-[30px] px-4 py-2 shadow"
              onClick={handleContinue}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Continue"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
