import { ComponentFixture, TestBed } from "@angular/core/testing";
import { FeatureChatNew } from "./feature-chat-new";

describe("FeatureChatList", () => {
    let component: FeatureChatNew;
    let fixture: ComponentFixture<FeatureChatNew>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeatureChatNew],
        }).compileComponents();

        fixture = TestBed.createComponent(FeatureChatNew);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it("should create", () => {
        expect(component).toBeTruthy();
    });
});
