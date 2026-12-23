#!/usr/bin/env python3
"""Checks for the weekly publish rules. No network and no solver."""

from __future__ import annotations

import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import fpl_2026_27 as job  # noqa: E402


def event(gw: int, deadline: str, finished: bool) -> dict:
    return {"id": gw, "deadline_time": deadline, "finished": finished, "data_checked": finished}


class PublishRulesTest(unittest.TestCase):
    def test_named_role_cards_receive_raw_xi_points_including_zero(self) -> None:
        plan = {
            "startingXI": [
                {"id": "fpl:1", "realisedPoints": 0},
                {"id": "fpl:2", "realisedPoints": 8},
            ],
            "captain": {"id": "fpl:1", "realisedPoints": None},
            "viceCaptain": {"id": "fpl:2", "realisedPoints": None},
        }
        job.sync_captain_card_points(plan)
        self.assertEqual(plan["captain"]["realisedPoints"], 0)
        self.assertEqual(plan["viceCaptain"]["realisedPoints"], 8)
        self.assertEqual([card["realisedPoints"] for card in plan["startingXI"]], [0, 8])

    def test_phrase_groups_ranges(self) -> None:
        self.assertEqual(job.gw_number_phrase([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13]), "1 to 10 and 12 to 13")
        self.assertEqual(job.week_label([11]), "Gameweek 11")
        self.assertEqual(job.week_label([11, 14]), "Gameweeks 11 and 14")

    def test_missing_weeks_are_the_passed_deadlines_without_a_file(self) -> None:
        events = [
            event(11, "2026-11-21T11:00:00Z", True),
            event(12, "2026-11-27T18:30:00Z", True),
            event(13, "2026-12-01T18:30:00Z", False),
            event(14, "2026-12-05T11:00:00Z", False),
        ]
        built_at = datetime(2026, 12, 2, 9, 0, tzinfo=timezone.utc)
        self.assertEqual(job.missing_after_deadline(events, {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11}, built_at), [12, 13])
        self.assertEqual(job.missing_after_deadline(events, {11, 12, 13}, built_at), [])

    def test_stall_is_more_than_eight_days_between_deadlines(self) -> None:
        published = [{"gw": 11, "officialDeadline": "2026-11-21T11:00:00Z"}]
        caught_up = [
            event(11, "2026-11-21T11:00:00Z", True),
            event(12, "2026-11-27T18:30:00Z", True),
        ]
        self.assertIsNone(job.publish_lag_message(published, caught_up))
        behind = caught_up + [event(13, "2026-11-29T11:00:01Z", True)]
        message = job.publish_lag_message(published, behind)
        self.assertIsNotNone(message)
        assert message is not None
        self.assertIn("GW11", message)
        self.assertIn("GW13", message)
        self.assertIn("more than 8 days", message)
        ahead = [{"gw": 13, "officialDeadline": "2026-12-01T18:30:00Z"}]
        self.assertIsNone(job.publish_lag_message(ahead, caught_up))

    def test_summary_names_replay_and_freeze_separately(self) -> None:
        def decision(gw: int, kind: str, points: int | None) -> dict:
            return {"gw": gw, "datasetKind": kind, "validatedPlan": {"realisedSquadTotalPoints": points}}

        text = job.season_summary(
            [
                decision(1, "historical-replay", 39),
                decision(11, "live-freeze", 39),
                decision(12, "historical-replay", 50),
                decision(13, "historical-replay", None),
            ]
        )
        self.assertIn("Gameweeks 1 and 12 are reconstructive replays, scored on official points.", text)
        self.assertIn("Gameweek 13 is a reconstructive replay with points still pending.", text)
        self.assertIn("Gameweek 11 is a live freeze.", text)
        self.assertNotIn("From Gameweek 11", text)

    def test_pending_replay_is_not_described_as_a_live_freeze(self) -> None:
        lines = job.limitations_for(
            "historical-replay",
            "2026-12-01T18:30:00Z",
            "2026-12-01T18:30:00Z",
            "2026-12-02T09:00:00Z",
            "reconstructive",
            "2 December 2026",
            True,
        )
        self.assertIn("reconstructive replay", lines[0])
        self.assertIn("2 December 2026", lines[0])
        self.assertIn("not frozen before the deadline", lines[0])
        self.assertNotIn("This plan was frozen", lines[0])
        settled = job.limitations_for(
            "historical-replay",
            "2026-08-21T17:30:00Z",
            "2026-08-21T17:30:00Z",
            "2026-11-18T12:00:00Z",
        )
        self.assertTrue(settled[0].startswith(
            "This is a reconstructive replay. The cutoff is first kickoff minus 90 minutes. "
            "The file was built on 18 November 2026, after these matches"
        ))


if __name__ == "__main__":
    unittest.main()
